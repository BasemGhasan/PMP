import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { runStressTests, exportStressTestResults } from '../../../../tests/stressTester';
import CustomAppbar from '../../components/navigation/customAppbar';
import { commonPatterns, screenStyles } from '../../design';


// Performance Test Screen
// Memory scaling + loading performance validation

const PerformanceTestScreen = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [stressResults, setStressResults] = useState(null);
  const [error, setError] = useState(null);

  const handleRunStressTests = async () => {
    setIsRunning(true);
    setError(null);
    setStressResults(null);

    try {
      console.log('🔥 Starting stress tests...');
      const results = await runStressTests();
      setStressResults(results);
      exportStressTestResults();
    } catch (err) {
      console.error('❌ Test failed:', err);
      setError(err.message);
    } finally {
      setIsRunning(false);
    }
  };

  const renderTestResult = (test, index) => {
    if (!test) return null;
    
    const isPassed = test.passed;
    const statusIcon = isPassed ? '✅' : '❌';
    const statusColor = isPassed ? '#4CAF50' : '#F44336';

    return (
      <View key={index} style={[styles.testCard, { borderLeftColor: statusColor }]}>
        <Text style={styles.testStatus}>{statusIcon} {isPassed ? 'PASS' : 'FAIL'}</Text>
        {Object.entries(test).map(([key, value]) => {
          if (key === 'passed' || key === 'error') return null;
          return (
            <Text key={key} style={styles.testDetail}>
              {key}: {typeof value === 'number' ? value.toFixed(2) : value}
            </Text>
          );
        })}
        {test.error && <Text style={styles.errorText}>Error: {test.error}</Text>}
      </View>
    );
  };

  return (
    <View style={commonPatterns.screenContainer}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={screenStyles.safeAreaTop} edges={['top']} />
      <CustomAppbar title="Performance Tests"/>
      
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Performance Tests</Text>
          <Text style={styles.subtitle}>
            Memory scaling + loading performance (1k-100k logs from Firebase)
          </Text>
          <Text style={[styles.subtitle, { marginTop: 8, fontWeight: 'bold', color: '#FF6F00' }]}>
            ⚠️ Requires at least 1 log in Firebase
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, isRunning && styles.buttonDisabled]}
          onPress={handleRunStressTests}
          disabled={isRunning}
        >
          {isRunning ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Run Tests</Text>
          )}
        </TouchableOpacity>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>❌ {error}</Text>
          </View>
        )}

        {stressResults && (
          <View style={styles.resultsContainer}>
            {/* Summary */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Test Summary</Text>
              {stressResults.realLogsCount > 0 && (
                <Text style={styles.summaryText}>
                  Real Logs Used: {stressResults.realLogsCount}
                </Text>
              )}
              <Text style={styles.summaryText}>
                Total Tests: {stressResults.summary.totalTests}
              </Text>
              <Text style={[styles.summaryText, { color: '#4CAF50' }]}>
                Passed: {stressResults.summary.passedTests}
              </Text>
              <Text style={[styles.summaryText, { color: '#F44336' }]}>
                Failed: {stressResults.summary.failedTests}
              </Text>
              <Text style={styles.summaryText}>
                Pass Rate: {stressResults.summary.passRate}%
              </Text>
              {stressResults.summary.error && (
                <Text style={[styles.summaryText, { color: '#F44336', marginTop: 8 }]}>
                  ⚠️ {stressResults.summary.error}
                </Text>
              )}
            </View>

            {/* Memory Tests */}
            {stressResults.memoryTests.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Memory Scaling Tests</Text>
                {stressResults.memoryTests.map((test, idx) => renderTestResult(test, `mem-${idx}`))}
              </View>
            )}

            {/* Loading Tests */}
            {stressResults.loadingTests.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Loading Performance Tests</Text>
                {stressResults.loadingTests.map((test, idx) => renderTestResult(test, `load-${idx}`))}
              </View>
            )}

            <Text style={styles.footerNote}>
              📊 Full report logged to console
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#FF6F00',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#FFE5E5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
  },
  resultsContainer: {
    marginTop: 20,
  },
  summaryCard: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 14,
    marginVertical: 2,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  testCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    marginBottom: 10,
  },
  testStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  testDetail: {
    fontSize: 12,
    color: '#555',
    marginVertical: 2,
  },
  footerNote: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginVertical: 10,
    fontStyle: 'italic',
  },
});

export default PerformanceTestScreen;
