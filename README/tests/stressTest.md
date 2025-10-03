# Performance Stress Testing Documentation

## Overview

This stress testing validates app performance using **real Firebase data amplification**. 
it fetches actual logs from your Firestore database 
once, then amplifies them locally to create test datasets ranging from 1,000 to 100,000 logs.

The approach ensures realistic performance validation while minimizing Firebase read costs and 
providing accurate insights into how the app scales with increasing data volumes.

## Test Suite

### 1. Memory Scaling Test (Auto-Calibrated)

**Purpose**: Validates that memory usage grows linearly as dataset size increases.

**How it works**:
- Tests datasets: 1k, 5k, 10k, 50k, 100k logs
- Auto-calibrates baseline from the first 1k dataset (no hardcoded thresholds)
- Projects expected memory for larger datasets using **linear** extrapolation
- Pass criteria: Actual memory stays within ±15% of projected memory

**Example**:
- If 1k logs = 1.1 MB baseline
- Then 10k logs should ≈ 11 MB (10x scaling)
- Test passes if actual memory is between 9.35 MB and 12.65 MB (±15%)

**Why it matters**: Prevents memory bloat that could crash the app on large datasets.

### 2. Loading Performance Test

**Purpose**: Validates that data fetching and processing completes within acceptable timeframes.

**How it works**:
- Simulates realistic fetch + process workflow
- Tests datasets: 1k, 5k, 10k logs
- Measures total time from fetch initiation to processing completion
- Reports: duration (ms), throughput (items/sec), pass/fail status

**Performance Thresholds**:
- 1k logs: < 500ms
- 5k logs: < 1500ms
- 10k logs: < 2000ms

**Why it matters**: Ensures responsive user experience even with large sprint log histories.

## Requirements

### Minimum Data
- **At least 1 log** must exist in your Firebase Firestore `logs` collection
- The test suite will amplify this data to create larger datasets

### Firebase Configuration

**Firestore Security Rules** must allow reads from the `logs` collection.

#### Required Firebase Rules Setup

Add the following rule to your `firestore.rules` file:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Allow authenticated users to read logs for stress testing
    match /logs/{logId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Additional collections (users, etc.)
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Important**: Ensure you're authenticated in the app before running tests, as the rules 
require `request.auth != null` for read access.

#### Deploying Firebase Rules

1. Open Firebase Console: https://console.firebase.google.com/
2. Select your project
3. Navigate to **Firestore Database** → **Rules** tab
4. Copy the rules above into the editor
5. Click **Publish** to deploy

## How to Run

1. **Ensure Prerequisites**:
   - At least 1 log exists in Firestore
   - Firebase rules allow authenticated reads
   - You're logged into the app

2. **Navigate to Performance Tests**:
   - Open the app
   - Go to the **Performance Tests** screen

3. **Execute Tests**:
   - Tap the **"Run Tests"** button
   - Wait for all tests to complete (may take 30-60 seconds)

4. **View Results**:
   - Check the on-screen test cards for pass/fail status
   - Review detailed console logs for memory usage and timing data


## Implementation Files

- **Test Suite**: `src/utils/performanceStressTester.js`
- **UI Screen**: `src/ui/features/performanceTest/performanceTestScreen.js`
- **Firebase Service**: `src/network/logsService.js`
