function createBatch(){

    const department =
        document.getElementById(
            "department"
        ).value;

    const employeeCount =
        Number(
            document.getElementById(
                "employeeCount"
            ).value
        );

    const batchSize = 30;

    const totalBatches =
        Math.ceil(
            employeeCount / batchSize
        );

    let output = "";

    for(
        let i = 1;
        i <= totalBatches;
        i++
    ){

        const remaining =
            employeeCount -
            ((i - 1) * batchSize);

        const currentSize =
            Math.min(
                batchSize,
                remaining
            );

        output += `
            <p>
            ${department}-${i}
            → ${currentSize} Employees
            </p>
        `;
    }

    document.getElementById(
        "batchResult"
    ).innerHTML = output;
}