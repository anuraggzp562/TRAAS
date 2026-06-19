const ctx = document.getElementById("departmentChart");

const departmentChart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: departments.map(d => d.name),
        datasets: [{
            label: "Pass Percentage",
            data: departments.map(d => d.passRate)
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});



document.getElementById("totalTrainers").textContent =
    dashboardData.totalTrainers;

document.getElementById("totalBatches").textContent =
    dashboardData.totalBatches;

document.getElementById("totalTrainees").textContent =
    dashboardData.totalTrainees;

document.getElementById("passRate").textContent =
    dashboardData.passRate + "%";



const departmentFilter =
    document.getElementById("departmentFilter");

departments.forEach(dept => {

    const option =
        document.createElement("option");

    option.value = dept.name;
    option.textContent = dept.name;

    departmentFilter.appendChild(option);
});



departmentFilter.addEventListener(
    "change",
    function(){

        const selected =
            this.value;

        if(selected === "All"){

            departmentChart.data.labels =
                departments.map(
                    d => d.name
                );

            departmentChart.data.datasets[0].data =
                departments.map(
                    d => d.passRate
                );

        }else{

            const dept =
                departments.find(
                    d => d.name === selected
                );

            departmentChart.data.labels =
                [dept.name];

            departmentChart.data.datasets[0].data =
                [dept.passRate];
        }

        departmentChart.update();
        if(selected === "All"){

    departmentDetails.innerHTML = `
        <p>Select a department to view details.</p>
    `;

}else{

    const details =
        departmentDetailsData[selected];

    departmentDetails.innerHTML = `
        <h3>${selected}</h3>

        <p><strong>Trainers:</strong>
        ${details.trainers}</p>

        <p><strong>Batches:</strong>
        ${details.batches}</p>

        <p><strong>Pass Rate:</strong>
        ${details.passRate}%</p>
    `;
}
    }
);



const trainers = [
{
    name: "Ravi",
    department: "Tech",
    passRate: 92
},
{
    name: "Priya",
    department: "HR",
    passRate: 89
},
{
    name: "Amit",
    department: "Sales",
    passRate: 87
},
{
    name: "Neha",
    department: "Finance",
    passRate: 85
},
{
    name: "Karan",
    department: "Customer Support",
    passRate: 83
},
{
    name: "Anurag",
    department: "Tech",
    passRate: 95
}

];



const trainerTableBody =
document.getElementById(
    "trainerTableBody"
);

trainers.forEach(trainer => {

    const row =
        document.createElement("tr");

    row.innerHTML = `
        <td>${trainer.name}</td>
        <td>${trainer.department}</td>
        <td>${trainer.passRate}%</td>
    `;

    trainerTableBody.appendChild(row);
});


const departmentDetails =
document.getElementById(
    "departmentDetails"
);



const batchTableBody =
document.getElementById(
    "batchTableBody"
);

batches.forEach(batch => {

    const row =
        document.createElement("tr");

    row.innerHTML = `
        <td>${batch.batchId}</td>
        <td>${batch.trainer}</td>
        <td>${batch.strength}</td>
        <td>${batch.passRate}%</td>
    `;

    batchTableBody.appendChild(row);
});


const bestBatch =
batches.reduce(
    (best, current) =>
        current.passRate > best.passRate
            ? current
            : best
);

const worstBatch =
batches.reduce(
    (worst, current) =>
        current.passRate < worst.passRate
            ? current
            : worst
);

document.getElementById(
    "batchInsights"
).innerHTML = `
    <p>
    <strong>Best Batch:</strong>
    ${bestBatch.batchId}
    (${bestBatch.passRate}%)
    </p>

    <p>
    <strong>Worst Batch:</strong>
    ${worstBatch.batchId}
    (${worstBatch.passRate}%)
    </p>
`;