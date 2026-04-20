
var schoolName = "ABC School";

function startSystem() {
    alert("Welcome to " + schoolName);

    var studentName = prompt("Enter your name:");

    studentName = studentName.toUpperCase();

    var marks = prompt("Enter your marks:");

    var totalMarks = 100;
    var percentage = (marks / totalMarks) * 100;

    var remainder = marks % 5;
    var power = marks ** 2;

    console.log("Remainder when divided by 5: " + remainder);
    console.log("Marks square: " + power);

    var grades = ["A", "B", "C", "D", "F"];

    var grade;

    if (percentage >= 80) {
        grade = grades[0];
    } else if (percentage >= 60) {
        grade = grades[1];
    } else if (percentage >= 50) {
        grade = grades[2];
    } else if (percentage >= 40) {
        grade = grades[3];
    } else {
        grade = grades[4];
    }

    alert("Student: " + studentName + "\nGrade: " + grade);

    console.log("Subjects List:");
    var subjects = ["Math", "English", "Science", "Computer"];
    for (var i = 0; i < subjects.length; i++) {
        console.log(subjects[i]);
    }

    var rollNumber = Math.floor(Math.random() * 1000);
    console.log("Generated Roll Number: " + rollNumber);

    var count = 1;
    while (count <= 3) {
        console.log("While Loop Count: " + count);
        count++;
    }

    var num = 1;
    do {
        console.log("Do While Count: " + num);
        num++;
    } while (num <= 3);

    function showMessage() {
        var message = "This is a local variable";
        console.log(message);
    }

    showMessage();

    console.log("School Name (Global): " + schoolName);
}

startSystem();