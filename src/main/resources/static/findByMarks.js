async function loadTopStudents() {
    const message = document.getElementById("message");
    const table = document.getElementById("resultTable");
    const tbody = document.getElementById("tbody");

    try {
        const response = await fetch("/student/findAllStudent/gretherThan");
        const students = await response.json();

        if (!students.length) {
            message.style.color = "red";
            message.innerText = "No student has marks above 75!";
            return;
        }

        students.forEach(student => {
            const tr = document.createElement("tr");
            [student.student_id, student.student_name, student.student_email,
             student.student_course, student.student_marks].forEach(value => {
                const td = document.createElement("td");
                td.textContent = value;

                tr.appendChild(td);
            });
            const updateTd = document.createElement("td");
            const updateLink = document.createElement("a");
            updateLink.href = "updateStudent.html?id=" + student.student_id;
            updateLink.textContent = "Update";
            updateLink.className = "btn";
            updateTd.appendChild(updateLink);
            tr.appendChild(updateTd);

            const deleteTd = document.createElement("td");
            const deleteLink = document.createElement("a");
            deleteLink.href = "deleteStudent.html?id=" + student.student_id;
            deleteLink.textContent = "Delete";
            deleteLink.className = "btn";
            deleteTd.appendChild(deleteLink);
            tr.appendChild(deleteTd);
            
            tbody.appendChild(tr);
        });

        table.style.display = "table";
    } catch (error) {
        console.log(error);
        message.style.color = "red";
        message.innerText = "Something went wrong!";
    }
}

loadTopStudents();