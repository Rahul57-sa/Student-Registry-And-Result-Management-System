document.getElementById("find").addEventListener("click", async function (event) {
    event.preventDefault();

    const message = document.getElementById("message");
    const table = document.getElementById("resultTable");
    const tbody = document.getElementById("tbody");

    const show = (text, ok = false) => {
        message.style.color = ok ? "green" : "red";
        message.innerText = text;
    };

    table.style.display = "none";
    tbody.innerHTML = "";

    const id = document.getElementById("id").value.trim();
    if (!id) return show("Student ID is required!");

    try {
        const response = await fetch("/student/findAllStudent");
        const all = await response.json();
        const student = all.find(s => String(s.student_id) === id);

        if (!student) return show("No student found with ID " + id);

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

        table.style.display = "table";
        show("Student found", true);
    } catch (error) {
        console.log(error);
        show("Something went wrong!");
    }
});