const params = new URLSearchParams(window.location.search);
if (params.get("id")) {
    document.getElementById("id").value = params.get("id");
}

document.getElementById("delete").addEventListener("click", async function (event) {
    event.preventDefault();

    const message = document.getElementById("message");
    const show = (text, ok = false) => {
        message.style.color = ok ? "green" : "red";
        message.innerText = text;
    };

    const id = document.getElementById("id").value.trim();
    if (!id) return show("Student ID is required!");

    try {
        const allResponse = await fetch("/student/findAllStudent");
        const all = await allResponse.json();
        if (!all.some(s => String(s.student_id) === id)) {
            return show("No student found with ID " + id);
        }

        const response = await fetch("/student/deleteStudent/studentId/" + id, {
            method: "DELETE"
        });

        const result = await response.text();

        if (response.ok) {
            show(result, true);
            document.getElementById("deleteForm").reset();
        } else {
            show("Failed (status " + response.status + ")");
            console.log("Server response:", result);
        }
    } catch (error) {
        console.log(error);
        show("Something went wrong!");
    }
});