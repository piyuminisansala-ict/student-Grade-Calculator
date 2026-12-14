function calculateGrade() {
    let name = document.getElementById("studentName").value;

    let mark1 = Number(document.getElementById("mark1").value);
    let mark2 = Number(document.getElementById("mark2").value);
    let mark3 = Number(document.getElementById("mark3").value);

    if (name === "" ||
        document.getElementById("mark1").value === "" ||
        document.getElementById("mark2").value === "" ||
        document.getElementById("mark3").value === "") {
        alert("Please fill in all fields!");
        return;
    }

    if ([mark1, mark2, mark3].some(mark => mark < 0 || mark > 100)) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    let total = mark1 + mark2 + mark3;
    let average = total / 3;
    let grade;

    if (average >= 75) {
        grade = "A";
    } else if (average >= 65) {
        grade = "B";
    } else if (average >= 50) {
        grade = "C";
    } else if (average >= 35) {
        grade = "S";
    } else {
        grade = "F";
    }

    document.getElementById("result").innerHTML =
        "<h3>Student Result</h3>" +
        "<p>Name: " + name + "</p>" +
        "<p>Total Marks: " + total + "</p>" +
        "<p>Average: " + average.toFixed(2) + "</p>" +
        "<p>Grade: " + grade + "</p>";
}
function clearForm() {
    document.getElementById("studentName").value = "";
    document.getElementById("mark1").value = "";
    document.getElementById("mark2").value = "";
    document.getElementById("mark3").value = "";
    document.getElementById("result").innerHTML = "";
}