function showStudents(){

fetch("http://localhost:3000/students")

.then(response => response.json())

.then(data => {

let output = "";

data.forEach(student => {

output += `<li>${student.name}</li>`;

});

document.getElementById("list").innerHTML = output;

});

}