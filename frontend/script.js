console.log("Student Management System Started");
const addButton = document.querySelector("button");

addButton.addEventListener("click", function () {
    if (
    nameInput.value === "" ||
    rollInput.value === "" ||
    departmentInput.value === ""
) {
    alert("Please fill all fields!");
    return;
}
    alert("Student Added Successfully!");
    const newRow = document.createElement("tr");

newRow.innerHTML = `
    <td>${nameInput.value}</td>
    <td>${rollInput.value}</td>
    <td>${departmentInput.value}</td>
`;

studentBody.appendChild(newRow);
let students = JSON.parse(localStorage.getItem("students")) || [];

students.push({
    name: nameInput.value,
    roll: rollInput.value,
    department: departmentInput.value
});

localStorage.setItem("students", JSON.stringify(students));

totalStudents.textContent = studentBody.rows.length;

nameInput.value = "";
rollInput.value = "";
departmentInput.value = "";
});
const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const departmentInput = document.getElementById("department");
const studentBody = document.getElementById("studentBody");
const totalStudents = document.getElementById("totalStudents");

addButton.addEventListener("click", function () {

    

});
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");

addButton.addEventListener("click", function () {

    studentList.innerHTML += `
    
        <p><strong>Name:</strong> ${nameInput.value}</p>
        <p><strong>Roll No:</strong> ${rollInput.value}</p>
        <p><strong>Department:</strong> ${departmentInput.value}</p>
        <hr>
    `;
    studentCount.textContent = "Total Students: " + studentList.querySelectorAll("hr").length;
    nameInput.value = "";
rollInput.value = "";
departmentInput.value = "";
});
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function () {
    studentList.innerHTML = "";
    studentCount.textContent = "Total Students: 0";
});
window.onload = function () {

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(function(student) {

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.department}</td>
        `;

        studentBody.appendChild(newRow);

    });

    totalStudents.innerText = studentBody.rows.length;

};






