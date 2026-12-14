
function calculateGrade() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    let marks = [m1, m2, m3, m4, m5];

    if (name.trim() === "" ||
        marks.some(m => !Number.isFinite(m) || m < 0 || m > 100)) {
        alert("Enter name and valid marks between 0 and 100!");
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;
    let percentage = total / 5;

    let grade;
    let result;

    if (marks.some(m => m < 33)) {
        grade = "F";
        result = "Fail";
    }
    else if (percentage >= 90) {
        grade = "A+";
        result = "Pass";
    }
    else if (percentage >= 80) {
        grade = "A";
        result = "Pass";
    }
    else if (percentage >= 70) {
        grade = "B";
        result = "Pass";
    }
    else if (percentage >= 60) {
        grade = "C";
        result = "Pass";
    }
    else if (percentage >= 50) {
        grade = "D";
        result = "Pass";
    }
    else {
        grade = "E";
        result = "Pass";
    }

    document.getElementById("result").innerHTML = `
        <h2>Student Result</h2>
        <p>Name: ${name}</p>
        <p>Total Marks: ${total}/500</p>
        <p>Percentage: ${percentage.toFixed(2)}%</p>
        <p>Grade: ${grade}</p>
        <h3>Result: ${result}</h3>
    `;
}
