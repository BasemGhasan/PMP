# Quick Start Guide - CSV Upload Feature

## 🚀 Getting Started

### Step 1: Install Dependencies (Already Done)
```bash
npm install react-native-document-picker react-native-fs papaparse
```

### Step 2: Create Test Users in Firestore

Go to Firebase Console → Firestore → `users` collection and ensure you have users with `userId` field:

```javascript
// Example user document
{
  id: "abc123",
  email: "user01@example.com",
  fullName: "John Doe",
  userId: "user01",  // ← This must match CSV assignee IDs
  role: "team member",
  team: "teamA"
}
```

**Required test users for sample CSV:**
- user01
- user02
- user03
- user04

### Step 3: Run the App
```bash
npm start
```

### Step 4: Test the Feature
1. Navigate to the 4th tab (Upload - cloud icon)
2. Tap "Select File"
3. Choose `test_jira_export.csv` from project root
4. Wait for processing
5. Check success message and warnings

### Step 5: Verify in Firestore
1. Open Firebase Console
2. Go to Firestore Database
3. Look for `sprintReports` collection
4. Open the latest document
5. Verify `members` object has calculated data

---

## 📊 Expected Test Results

### Input (test_jira_export.csv)
12 total rows with different statuses and assignees

### Output (Firestore Document)
```javascript
{
  sprintId: "PLACEHOLDER_SPRINT_ID",
  uploadedAt: "2025-10-30T...",
  members: {
    "user01": {
      completedStoryCount: 3,        // PROJ-101, 102, 109
      totalStoryPoints: 16,           // 5 + 3 + 8
      totalEstimateHours: 19.00,      // (28800 + 14400 + 25200) / 3600
      totalSpentHours: 20.50,         // (25200 + 18000 + 28800) / 3600
      differenceHours: -1.50          // 19.00 - 20.50
    },
    "user02": {
      completedStoryCount: 1,        // Only PROJ-103
      totalStoryPoints: 8,
      totalEstimateHours: 10.00,
      totalSpentHours: 9.00,
      differenceHours: 1.00
    },
    "user03": {
      completedStoryCount: 2,        // PROJ-105, 108
      totalStoryPoints: 16,
      totalEstimateHours: 17.00,
      totalSpentHours: 17.50,
      differenceHours: -0.50
    },
    "user04": {
      completedStoryCount: 2,        // PROJ-111, 112
      totalStoryPoints: 13,
      totalEstimateHours: 14.00,
      totalSpentHours: 14.33,
      differenceHours: -0.33
    }
  },
  missingTickets: ["PROJ-106"]  // Done but missing estimate
}
```

### Why These Rows Were Excluded:
- **PROJ-106**: Missing Σ Original Estimate → tracked in missingTickets
- **PROJ-107**: Status is "In Progress" (not Done/Closed)
- **PROJ-110**: Status is Done but Resolution is empty

---

## 🎯 Business Rules Quick Reference

### Completion Rule
✅ Include row IF: `Status === "Done" OR "Closed"` **AND** `Resolution !== empty`  
❌ Exclude row IF: Any condition fails

### Calculations (Per User)
1. **Story Completion**: Count of completed rows
2. **Story Points**: Sum of all story points (0 if empty)
3. **Time Difference**: (Original Estimate - Time Spent) in hours

### User Matching
- CSV `Assignee` → Firestore `userId` (case-insensitive)
- Only matched users included
- Unmatched shown in warnings

---

## 🔍 Troubleshooting

### No users showing up in results
**Cause**: CSV assignee IDs don't match Firestore `userId` fields  
**Fix**: Check user documents have correct `userId` values

### "Required columns are missing" error
**Cause**: CSV columns don't match exact names  
**Fix**: Ensure column headers match exactly:
- `Status` (not "status" or "STATUS")
- `Σ Original Estimate` (with Σ symbol)
- etc.

### Upload button does nothing
**Cause**: File picker cancelled or crashed  
**Fix**: Check console logs, try different file

### Data in Firestore looks wrong
**Cause**: Business rules working as intended  
**Fix**: Review which rows meet completion criteria

---

## 📝 Key Files to Know

### Making Changes
- **Business logic**: `src/hooks/useCsvUpload.js`
- **UI**: `src/ui/features/csvUpload/csvUploadScreen.js`
- **Constants**: `src/utils/constants.js`
- **Firestore**: `src/network/sprintReportsService.js`

### Understanding the Code
Every important line has comments explaining:
- Why we're doing it
- What the business rule is
- How it works

Look for comments like:
```javascript
// Step 1: Pick file using document picker
// Check if row meets completion criteria
// Only include rows that pass the Completion rule
```

---

## 🧪 Creating Your Own Test CSV

### Minimum CSV Structure
```csv
Status,Resolution,Issue key,Assignee,Σ Original Estimate,Σ Time Spent,Custom field (Story Points)
Done,Fixed,TEST-1,user01,3600,3600,1
```

### Tips
1. Save as UTF-8 encoding
2. Use exact column names (case-sensitive)
3. Time values in seconds (3600 = 1 hour)
4. Story points can be empty (treated as 0)
5. Assignee must match a user's `userId` in Firestore

---

## 🎨 UI Navigation

```
Bottom Tab Navigator
├── Users (people icon)
├── Charts (bar-chart icon)
├── Logs (list icon)
└── Upload (cloud-upload icon) ← NEW!
```

---

## ✅ Checklist Before Testing

- [ ] Dependencies installed (`npm install`)
- [ ] Firebase configured (`firebaseConfig.js`)
- [ ] Test users created in Firestore with `userId` field
- [ ] Test CSV file ready (`test_jira_export.csv`)
- [ ] App running (`npm start`)
- [ ] Can navigate to Upload tab
- [ ] File picker opens when button tapped

---

## 📚 Additional Resources

- **Full Documentation**: `README/csvUploadFeature.md`
- **Implementation Details**: `README/IMPLEMENTATION_SUMMARY.md`
- **Sample Data**: `test_jira_export.csv`

---

## 💡 Pro Tips

1. **Start Small**: Use the 12-row test CSV first
2. **Check Console**: Watch for parsing logs and errors
3. **Firestore First**: Verify data structure before debugging
4. **Test Edge Cases**: Empty fields, wrong formats, etc.
5. **Read Comments**: The code explains itself!

---

## 🎉 You're Ready!

The feature is complete and ready to test. Just create the test users in Firestore and upload the CSV file. Everything else is automated!

**Need help?** Check the detailed documentation in `README/csvUploadFeature.md`
