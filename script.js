// 1. List of student names
const students = ["Rahul", "Sneha", "Aditya", "Meera", "Kiran"];

// 2. Find the container where checkboxes will appear
const container = document.getElementById("list");

// 3. Loop through each student and create checkbox + label
students.forEach(name => {
    const div = document.createElement("div");
    div.className = "student"; // <div class="student"></div>

    div.innerHTML = `
        <input type="checkbox" id="${name}">
        <label for="${name}">${name}</label>
        `; 
        /*${name} part means:Replace with actual student name

        template literal (backticks `)- unique way of writing strings
        allows insertion of variables inside string using ${variable_name}
        
        div.innerHTML = "<input type='checkbox' id='" + name + "'>" +
                "<label for='" + name + "'>" + name + "</label>";
        without template literals.
        
        makes building dynamic*/


    container.appendChild(div);
});
