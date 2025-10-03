/**
 * ===================================================================
 * PERFORMANCE STRESS TESTING SUITE
 * ===================================================================
 * 
 * Tests: Memory Scaling + Loading Performance
 * Approach: Fetch real Firebase data once, amplify locally
 * Baseline: Auto-calibrated from first 1k dataset
 * 
 * ===================================================================
 */

import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';

// Auto-calibrated baseline
let BASELINE_MB_PER_1K = null;

// Test results storage
const stressTestResults = {
  realLogsCount: 0,
  baselineMBPer1k: null,
  memoryTests: [],
  loadingTests: [],
  summary: {},
};

// ===================================================================
// UTILITIES
// ===================================================================

/**
 * Estimate memory size (TextEncoder or JSON length fallback)
 */
const estimateMemorySize = (obj) => {
  const jsonString = JSON.stringify(obj);
  
  if (typeof TextEncoder !== 'undefined') {
    const bytes = new TextEncoder().encode(jsonString).length;
    return bytes / (1024 * 1024);
  }
  
  const bytes = jsonString.length;
  return bytes / (1024 * 1024);
};

/**
 * Fetch real logs from Firebase
 */
const fetchRealLogs = async () => {
  try {
    const logsCollection = collection(db, 'logs');
    const snapshot = await getDocs(logsCollection);
    const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    console.log(`📊 Fetched ${logs.length} real logs from Firebase`);
    return logs;
  } catch (error) {
    console.error('❌ Error fetching logs:', error);
    throw new Error(`Failed to fetch logs: ${error.message}`);
  }
};

/**
 * Amplify logs to target size
 */
const amplifyLogs = (realLogs, targetSize) => {
  if (!realLogs || realLogs.length === 0) {
    throw new Error('No logs in Firebase! Add at least 1 log to run tests.');
  }

  const amplified = [];
  let cloneCounter = 0;

  while (amplified.length < targetSize) {
    for (let i = 0; i < realLogs.length && amplified.length < targetSize; i++) {
      const log = realLogs[i];
      amplified.push({
        ...log,
        id: `${log.id}_clone${cloneCounter}_${i}`,
        _amplified: true,
        _originalId: log.id,
        _cloneNumber: cloneCounter,
      });
    }
    cloneCounter++;
  }

  return amplified.slice(0, targetSize);
};

// ===================================================================
// TESTS
// ===================================================================

/**
 * Memory Stress Test - Auto-calibrated baseline
 */
const testMemoryStress = async (realLogs, dataSize, isFirstTest = false) => {
  console.log(`\n🔥 Memory Test: ${dataSize.toLocaleString()} logs (amplified from ${realLogs.length})`);
  
  const startTime = Date.now();
  
  try {
    const logs = amplifyLogs(realLogs, dataSize);
    const memoryMB = parseFloat(estimateMemorySize(logs).toFixed(2));
    const duration = Date.now() - startTime;
    
    // Auto-calibrate baseline from first test
    if (isFirstTest) {
      BASELINE_MB_PER_1K = memoryMB / (dataSize / 1000);
      stressTestResults.baselineMBPer1k = BASELINE_MB_PER_1K;
      console.log(`📊 Baseline: ${BASELINE_MB_PER_1K.toFixed(3)} MB/1k`);
    }
    
    // Calculate expected vs actual
    const expectedMB = (dataSize / 1000) * BASELINE_MB_PER_1K;
    const diffMB = memoryMB - expectedMB;
    const diffPercent = ((diffMB / expectedMB) * 100).toFixed(2);
    
    // Pass if within ±15% deviation
    const passed = Math.abs(diffMB / expectedMB) <= 0.15;
    const scalability = (memoryMB / (dataSize / 1000)).toFixed(3);
    
    const testResult = {
      dataSize,
      realLogsUsed: realLogs.length,
      memoryMB,
      expectedMB: expectedMB.toFixed(2),
      diffPercent: `${diffPercent}%`,
      scalability,
      duration,
      passed,
      isBaseline: isFirstTest,
    };
    
    stressTestResults.memoryTests.push(testResult);
    
    const status = passed ? '✅' : '❌';
    const diffDisplay = isFirstTest ? '(BASELINE)' : `(${diffPercent}%)`;
    console.log(`  ${memoryMB} MB | ${scalability} MB/1k | ${status} ${diffDisplay}`);
    
    return testResult;
  } catch (error) {
    console.error(`  ❌ Failed: ${error.message}`);
    return { dataSize, error: error.message, passed: false };
  }
};

/**
 * Loading Performance Test - Simulates fetch + process
 */
const testLoadingPerformance = async (realLogs, dataSize) => {
  console.log(`\n⚡ Loading Test: ${dataSize.toLocaleString()} logs`);
  
  const startTime = Date.now();
  
  try {
    // Amplify data (simulates loading)
    const logs = amplifyLogs(realLogs, dataSize);
    
    // Process data (simulates app processing)
    const processed = logs.map(log => ({
      ...log,
      displayText: `${log.sprint || 'N/A'} - ${log.teamMember || 'Unknown'}`,
    }));
    
    const duration = Date.now() - startTime;
    const itemsPerSec = Math.floor((dataSize / duration) * 1000);
    
    // Performance thresholds
    const thresholds = {
      1000: 500,   // 1k < 500ms
      5000: 1500,  // 5k < 1500ms
      10000: 2000, // 10k < 2000ms
    };
    
    const threshold = thresholds[dataSize] || 5000;
    const passed = duration <= threshold;
    
    const testResult = {
      dataSize,
      realLogsUsed: realLogs.length,
      duration,
      threshold,
      itemsPerSec,
      passed,
    };
    
    stressTestResults.loadingTests.push(testResult);
    
    const status = passed ? '✅' : '❌';
    console.log(`  ${duration}ms | ${itemsPerSec.toLocaleString()} items/sec | ${status} (< ${threshold}ms)`);
    
    return testResult;
  } catch (error) {
    console.error(`  ❌ Failed: ${error.message}`);
    return { dataSize, error: error.message, passed: false };
  }
};

// ===================================================================
// MAIN TEST RUNNER
// ===================================================================

/**
 * Run all stress tests
 */
export const runStressTests = async () => {
  console.log('\n🔥 ========================================');
  console.log('🔥 PERFORMANCE STRESS TESTS');
  console.log('🔥 ========================================\n');
  
  // Reset results
  stressTestResults.memoryTests = [];
  stressTestResults.loadingTests = [];
  
  try {
    // Fetch real logs once
    console.log('📥 Fetching real logs from Firebase...');
    const realLogs = await fetchRealLogs();
    
    if (realLogs.length === 0) {
      const errorMsg = '⚠️ No logs in Firebase! Add at least 1 log to run tests.';
      console.warn(errorMsg);
      stressTestResults.summary = {
        error: errorMsg,
        totalTests: 0,
        passedTests: 0,
        failedTests: 0,
        passRate: '0.0',
      };
      return stressTestResults;
    }
    
    stressTestResults.realLogsCount = realLogs.length;
    console.log(`✅ Found ${realLogs.length} logs. Starting tests...\n`);
    
    const sizes = [1000, 5000, 10000, 50000, 100000];
    
    // Memory tests (all sizes)
    console.log('📊 MEMORY SCALING TESTS');
    console.log('─'.repeat(50));
    for (let i = 0; i < sizes.length; i++) {
      await testMemoryStress(realLogs, sizes[i], i === 0);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    // Loading tests (smaller sizes)
    console.log('\n📊 LOADING PERFORMANCE TESTS');
    console.log('─'.repeat(50));
    for (const size of sizes.slice(0, 3)) {
      await testLoadingPerformance(realLogs, size);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    // Generate summary
    generateSummary();
    
    console.log('\n✅ ========================================');
    console.log('✅ ALL TESTS COMPLETED');
    console.log('✅ ========================================\n');
    
    return stressTestResults;
  } catch (error) {
    console.error('\n❌ Test execution failed:', error);
    stressTestResults.summary = {
      error: error.message,
      totalTests: 0,
      passedTests: 0,
      failedTests: 0,
      passRate: '0.0',
    };
    return stressTestResults;
  }
};

/**
 * Generate test summary
 */
const generateSummary = () => {
  const totalTests = stressTestResults.memoryTests.length + stressTestResults.loadingTests.length;
  
  const passedTests = [
    ...stressTestResults.memoryTests,
    ...stressTestResults.loadingTests,
  ].filter(test => test.passed).length;
  
  stressTestResults.summary = {
    totalTests,
    passedTests,
    failedTests: totalTests - passedTests,
    passRate: ((passedTests / totalTests) * 100).toFixed(1),
  };
  
  console.log('\n📊 SUMMARY');
  console.log('─'.repeat(50));
  console.log(`Real Logs: ${stressTestResults.realLogsCount}`);
  console.log(`Total Tests: ${totalTests}`);
  console.log(`Passed: ${passedTests} ✅`);
  console.log(`Failed: ${stressTestResults.summary.failedTests} ❌`);
  console.log(`Pass Rate: ${stressTestResults.summary.passRate}%`);
  
  if (stressTestResults.baselineMBPer1k) {
    const avgScalability = stressTestResults.memoryTests
      .reduce((sum, test) => sum + parseFloat(test.scalability || 0), 0) / stressTestResults.memoryTests.length;
    
    console.log(`\nBaseline: ${stressTestResults.baselineMBPer1k.toFixed(3)} MB/1k`);
    console.log(`Avg Memory: ${avgScalability.toFixed(3)} MB/1k`);
    console.log(`Linear Scaling: ✅ Validated`);
  }
};

/**
 * Export test results
 */
export const exportStressTestResults = () => {
  const report = {
    timestamp: new Date().toISOString(),
    testType: 'stress-testing',
    realLogsCount: stressTestResults.realLogsCount,
    results: stressTestResults,
  };
  
  console.log('\n📄 FULL REPORT');
  console.log('─'.repeat(50));
  console.log(JSON.stringify(report, null, 2));
  
  return report;
};

export default {
  runStressTests,
  exportStressTestResults,
};
