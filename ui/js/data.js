const departments = [
    { name: "Tech", passRate: 91 },
    { name: "Finance", passRate: 78 },
    { name: "Sales", passRate: 84 },
    { name: "Customer Support", passRate: 88 },
    { name: "Operations", passRate: 80 },
    { name: "HR", passRate: 92 },
    { name: "Quality", passRate: 86 },
    { name: "Marketing", passRate: 82 }
];

const dashboardData = {
    totalTrainers: 12,
    totalBatches: 50,
    totalTrainees: 500,
    passRate: 84
};



const departmentDetailsData = {
    Tech: {
        trainers: 3,
        batches: 12,
        passRate: 91
    },
    Finance: {
        trainers: 2,
        batches: 8,
        passRate: 78
    },
    Sales: {
        trainers: 2,
        batches: 10,
        passRate: 84
    },
    "Customer Support": {
        trainers: 1,
        batches: 6,
        passRate: 88
    },
    Operations: {
        trainers: 1,
        batches: 5,
        passRate: 80
    },
    HR: {
        trainers: 1,
        batches: 4,
        passRate: 92
    },
    Quality: {
        trainers: 1,
        batches: 3,
        passRate: 86
    },
    Marketing: {
        trainers: 0,
        batches: 2,
        passRate: 82
    }
};



const batches = [
{
    batchId: "TECH-JUN-01",
    trainer: "Ravi",
    department: "Tech",
    strength: 20,
    passRate: 90
},
{
    batchId: "TECH-JUN-02",
    trainer: "Ravi",
    department: "Tech",
    strength: 18,
    passRate: 85
},
{
    batchId: "FIN-JUN-01",
    trainer: "Neha",
    department: "Finance",
    strength: 15,
    passRate: 78
},
{
    batchId: "SALES-JUN-01",
    trainer: "Amit",
    department: "Sales",
    strength: 22,
    passRate: 84
},
{
    batchId: "CS-JUN-01",
    trainer: "Karan",
    department: "Customer Support",
    strength: 25,
    passRate: 88
}
];