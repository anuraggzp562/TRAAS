# Data Model

## Department

Stores training departments and specializations.

```text
departmentId
departmentName
departmentCode
trainingDurationDays
```

Examples:

```text
IST - Inhouse Sales Training
IPT - Inhouse Process Training
FST - Field Sales Training
FPT - Field Process Training
CST - Customer Support Training
CSE - Customer Success Experience
```

---

## Trainer

Stores trainer information.

```text
trainerId
trainerName
designation
departmentId
specialization
status
joiningDate
```

Status:

```text
Available
Busy
On Leave
```

Examples:

```text
Jitendra Kumar
Annu Verma
Rahul Kacher
Anwesha Chakraborty
```

---

## Batch

Stores training batch information.

```text
batchId
batchName
departmentId
trainerId
startDate
endDate
batchSize
status
```

Status:

```text
Upcoming
Active
Completed
```

Examples:

```text
CST-001
IPT-015
FST-022
```

---

## Trainee

Stores trainee records.

```text
traineeId
traineeName
batchId
joiningDate
```

---

## Attendance

Stores attendance metrics.

```text
attendanceId
traineeId
batchId
attendancePercentage
```

Example:

```text
92%
85%
100%
```

---

## Assessment

Stores assessment results.

```text
assessmentId
traineeId
batchId
preTestScore
postTestScore
finalScore
result
```

Result:

```text
Pass
Fail
```

---

## Trainer KPI

Stores trainer performance metrics.

```text
trainerKpiId
trainerId
totalBatches
totalTrainingHours
averageAttendance
passPercentage
averageAssessmentScore
utilizationPercentage
```

---

## Batch KPI

Stores batch performance metrics.

```text
batchKpiId
batchId
batchSize
attendancePercentage
passPercentage
averageAssessmentScore
completionRate
```

---

## Department KPI

Stores department-level analytics.

```text
departmentKpiId
departmentId
totalBatches
totalTrainees
averageAttendance
passPercentage
averageAssessmentScore
```

---

# Relationships

Department

```text
Department
    ↓
Trainer
    ↓
Batch
    ↓
Trainee
```

Analytics Layer

```text
Attendance
Assessment

↓

Trainer KPI
Batch KPI
Department KPI
```

---

# Key Analytics Questions Supported

1. Which trainer has highest pass percentage?

2. Which department performs best?

3. Which trainer is currently available?

4. Which trainer has highest workload?

5. Which batch achieved highest assessment score?

6. Monthly pass rate trends.

7. Department-wise performance comparison.

8. Trainer utilization analysis.

9. Attendance vs performance analysis.

10. Training effectiveness reporting.
