const addBonus = (salary) => salary + (salary * 10 / 100);

function calculateSalary() {
    let salary = Number(document.getElementById("salary").value);

    let finalSalary = addBonus(salary);

    document.getElementById("result").innerHTML =
        "Salary with 10% Bonus: " + finalSalary;
}