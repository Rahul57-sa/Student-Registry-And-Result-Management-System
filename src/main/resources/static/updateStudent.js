const params = new URLSearchParams(window.location.search);
if (params.get("id")) {
    document.getElementById("id").value = params.get("id");
}

document.getElementById("options").addEventListener("change" , (event)=>{
    let choice = event.target.value;
    event.preventDefault();

    document.querySelectorAll(".name , .email , .department , .marks").forEach(element => {
            element.style.display = "none";
        });

    if(choice == "name"){
        document.querySelectorAll(".name").forEach(element => {
            element.style.display = "block";
        });
        
    }else if(choice == "email"){
         document.querySelectorAll(".email").forEach(element => {
            element.style.display = "block";
        });
        
    }else if(choice == "department"){
         document.querySelectorAll(".department").forEach(element => {
            element.style.display = "block";
        });
        
    }else if(choice == "marks"){
         document.querySelectorAll(".marks").forEach(element => {
            element.style.display = "block";
        });
        
    }
});


document.getElementById("update").addEventListener("click", async function (event) {
    event.preventDefault();

    const message = document.getElementById("message");
    const show = (text, ok = false) => {
        message.style.color = ok ? "green" : "red";
        message.innerText = text;
    };

    const choice = document.getElementById("options").value;
    const id = document.getElementById("id").value.trim();

    if (!id) return show("Student ID is required!");
    if (!choice) return show("Select a field to update!");

    const newValue = document.getElementById(choice).value.trim();
    if (!newValue) return show("Enter the new " + choice + "!");

    if (choice == "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newValue)) {
        return show("Enter a valid email!");
    }
    if (choice == "marks") {
        const m = Number(newValue);
        if (isNaN(m) || m < 0 || m > 100) return show("Enter valid marks (0-100)!");
    }

    const fieldMap = {
        name: "student_name",
        email: "student_email",
        department: "student_course",
        marks: "student_marks"
    };

    try {
        const allResponse = await fetch("/student/findAllStudent");
        const all = await allResponse.json();
        const student = all.find(s => String(s.student_id) === id);

        if (!student) return show("No student found with ID " + id);

        student[fieldMap[choice]] = choice == "marks" ? Number(newValue) : newValue;

        const response = await fetch("/student/updateStudent", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });

        const result = await response.text();

        if (response.ok) {
            show(result, true);
            document.getElementById("updateForm").reset();
            document.querySelectorAll(".name , .email , .department , .marks").forEach(el => el.style.display = "none");
        } else {
            show("Failed (status " + response.status + ")");
            console.log("Server response:", result);
        }
    } catch (error) {
        console.log(error);
        show("Something went wrong!");
    }
});