
document.getElementById("studentForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const message = document.getElementById("message");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();
    const marksValue = document.getElementById("marks").value.trim();
    const marks = Number(marksValue);

    if (!name || !email || !department || !marksValue) {
        message.style.color = "red";
        message.innerText = "All fields are required!";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.style.color = "red";
    message.innerText = "Enter a valid email!";
     return;
    }

    if (isNaN(marks) || marks < 0 || marks > 100) {
        message.style.color = "red";
        message.innerText = "Enter valid marks (0-100)!";
        return;
    }

    // Get data from HTML form
       const student = {
        student_name: name,
        student_email: email,
        student_course: department,
        student_marks: marks
    };

    try {

        const response = await fetch("/student/createStudent", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        const result = await response.text();

        message.style.color = response.ok ? "green" : "red";
        message.innerText = response.ok ? result : "Failed (status " + response.status + ")";
        if (!response.ok) console.log("Server response:", result);
          if (response.ok) {
            document.getElementById("studentForm").reset();
        }

    } catch(error) {

        console.log(error);
        document.getElementById("message").innerText =
            "Something went wrong!";
    }

});
