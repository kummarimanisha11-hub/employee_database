let employees = JSON.parse(localStorage.getItem("employees")) || [];

displayEmployees();

function addEmployee() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;

    if (name === "" || role === "") {
        alert("Please enter details");
        return;
    }

    employees.push({ name, role });

    localStorage.setItem("employees", JSON.stringify(employees));

    displayEmployees();

    document.getElementById("name").value = "";
    document.getElementById("role").value = "";
}

function displayEmployees() {
    let list = document.getElementById("employeeList");
    list.innerHTML = "";

    employees.forEach((emp, index) => {
        list.innerHTML += `
            <tr>
                <td>${emp.name}</td>
                <td>${emp.role}</td>
                <td>
                    <button onclick="editEmployee(${index})">Edit</button>
                    <button onclick="deleteEmployee(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteEmployee(index) {
    employees.splice(index, 1);

    localStorage.setItem("employees", JSON.stringify(employees));

    displayEmployees();
}

function editEmployee(index) {
    let newName = prompt("Enter new name", employees[index].name);
    let newRole = prompt("Enter new role", employees[index].role);

    if (newName && newRole) {
        employees[index].name = newName;
        employees[index].role = newRole;

        localStorage.setItem("employees", JSON.stringify(employees));

        displayEmployees();
    }
}