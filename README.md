# Student Registration and Result Management System
 
A web application for managing student records, built with **Spring Boot**, **MySQL** and a plain **HTML / CSS / JavaScript** frontend.
 
Built as **Task 2** of the Java Technical Coding Assignment (Web Technologies and SQL).
 
---
 
## Features
 
- Register a new student
- Update a student's details (choose which field to update)
- Delete a student by ID
- Search a student by ID
- Display all students in an HTML table, with **Update** and **Delete** buttons on every row
- Display students who scored more than 75 marks
- Mandatory field validation in JavaScript (empty fields, email format, marks between 0 and 100)
 
---
 
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (Fetch API) |
| Backend | Java 21, Spring Boot 4.2.0 (Spring Web MVC) |
| Persistence | Spring Data JPA (Hibernate) |
| Database | MySQL |
| Build tool | Maven |
 
---
 
## Project Structure
 
```
Student_Management_System
├── pom.xml
└── src
    └── main
        ├── java/com/student
        │   ├── StudentManagementSystemApplication.java
        │   ├── controller/StudentController.java
        │   ├── entity/Student.java
        │   ├── repository/StudentRepository.java
        │   └── service
        │       ├── IStudentService.java
        │       └── StudentService.java
        └── resources
            ├── application.properties
            └── static
                ├── home.html / home.css
                ├── register.html / .css / .js
                ├── updateStudent.html / .css / .js
                ├── deleteStudent.html / .css / .js
                ├── findStudentById.html / .js
                ├── findAllStudent.html / .js
                ├── findByMarks.html / .js
                └── style.css
```
 
---
 
## Database
 
### Creation script
 
The table is created automatically by Hibernate (`spring.jpa.hibernate.ddl-auto=update`), but you can also create it manually:
 
```sql
CREATE DATABASE IF NOT EXISTS `student-management-system`;
USE `student-management-system`;
 
CREATE TABLE IF NOT EXISTS student (
    student_id     INT AUTO_INCREMENT PRIMARY KEY,
    student_name   VARCHAR(255) NOT NULL,
    student_email  VARCHAR(255) NOT NULL UNIQUE,
    student_course VARCHAR(255) NOT NULL,
    student_marks  DOUBLE       NOT NULL
);
```
 
### SQL queries used
 
```sql
-- INSERT
INSERT INTO student (student_name, student_email, student_course, student_marks)
VALUES ('Rahul', 'rahul@example.com', 'BCA', 82);
 
-- SELECT all
SELECT * FROM student;
 
-- SELECT by ID (WHERE)
SELECT * FROM student WHERE student_id = 1;
 
-- Marks greater than 75 (WHERE + ORDER BY)
SELECT * FROM student WHERE student_marks > 75 ORDER BY student_marks DESC;
 
-- UPDATE
UPDATE student SET student_marks = 90 WHERE student_id = 1;
 
-- DELETE
DELETE FROM student WHERE student_id = 1;
 
-- Aggregate functions
SELECT COUNT(*)           AS total_students,
       AVG(student_marks) AS average_marks,
       MAX(student_marks) AS highest_marks,
       MIN(student_marks) AS lowest_marks
FROM student;
```
 
---
 
## Requirements
 
- JDK 21
- Maven (or the included `mvnw` wrapper)
- MySQL Server running on port 3306
 
---
 
## Configuration
 
Edit `src/main/resources/application.properties` to match your MySQL setup:
 
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student-management-system
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
server.port=8081
```
 
Change `username` and `password` to your own MySQL credentials.
 
---
 
## How to Run
 
1. Start MySQL and create the database:
 
   ```sql
   CREATE DATABASE IF NOT EXISTS `student-management-system`;
   ```
 
2. Run the application using one of these methods.
 
   **Eclipse / STS:** import the project as an *Existing Maven Project*, then right-click `StudentManagementSystemApplication.java` and choose **Run As → Spring Boot App**.
 
   **Command line:**
 
   ```bash
   ./mvnw spring-boot:run
   ```
 
   On Windows use `mvnw.cmd spring-boot:run`.
 
3. Open the application in your browser:
 
   ```
   http://localhost:8081/home.html
   ```
 
---
 
## Web Pages
 
| Page | URL |
|---|---|
| Home | `/home.html` |
| Register student | `/register.html` |
| Update student | `/updateStudent.html` |
| Delete student | `/deleteStudent.html` |
| Find student by ID | `/findStudentById.html` |
| All students | `/findAllStudent.html` |
| Students with marks above 75 | `/findByMarks.html` |
 
The **All students** page has **Update** and **Delete** buttons on each row. They open the matching page with the student ID already filled in.
 
---
 
## REST API
 
Base path: `/student`
 
| Method | Endpoint | Description |
|---|---|---|
| POST | `/student/createStudent` | Register a student |
| PUT | `/student/updateStudent` | Update a student (body must include `student_id`) |
| DELETE | `/student/deleteStudent/studentId/{studentId}` | Delete a student |
| GET | `/student/findStudent/studentId/{studentId}` | Check whether a student exists |
| GET | `/student/findAllStudent` | List all students |
| GET | `/student/findAllStudent/gretherThan` | List students with marks above 75 |
 
### Sample request body
 
```json
{
  "student_name": "Rahul",
  "student_email": "rahul@example.com",
  "student_course": "BCA",
  "student_marks": 82
}
```
 
---
 
## Validation
 
JavaScript validation runs before every request:
 
- Name, email, course and marks are required
- Email must be in a valid format
- Marks must be a number between 0 and 100
 
The database also enforces `NOT NULL` on all fields and a `UNIQUE` constraint on email, so registering a duplicate email fails.
 
---
 
## Author
 
**Rahul Sathvara**
BCA (Honours), Monark University | Internship at QSpiders Ahmedabad
 
