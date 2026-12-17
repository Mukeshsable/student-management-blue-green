
const API_URL = "/api/students";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Fetch students from backend
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        const students = await response.json();

        studentList.innerHTML = "";

        if (students.length === 0) {
            studentList.innerHTML =
                '<tr><td colspan="5">No students found</td></tr>';
            return;
        }

        students.forEach(student => {
            const row = document.createElement("tr");

            const values = [
                student.id,
                student.name,
                student.email,
                student.course
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            studentList.appendChild(row);
        });

    } catch (error) {
        studentList.innerHTML =
            '<tr><td colspan="5">Backend connection failed</td></tr>';

        console.error(error);
    }
}

// Add student
studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim()
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            throw new Error("Failed to add student");
        }

        studentForm.reset();
        loadStudents();

    } catch (error) {
        alert("Unable to add student");
        console.error(error);
    }
});

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete student");
        }

        loadStudents();

    } catch (error) {
        alert("Unable to delete student");
        console.error(error);
    }
}

// Initial load
loadStudents();
