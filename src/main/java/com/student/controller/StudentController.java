package com.student.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.student.entity.Student;
import com.student.repository.StudentRepository;
import com.student.service.IStudentService;

@RestController
@RequestMapping("/student")
public class StudentController {
	
	@Autowired
	StudentRepository studentRepository;
	
	@Autowired
	IStudentService studentService;

	
	@PostMapping("/createStudent")
	public String createStudent(@RequestBody Student student) {
		return studentService.createStudent(student) ;
	}
	
	@PutMapping("/updateStudent")
	public String updateStudent(@RequestBody Student student) {
		return studentService.updateStudent(student);
	}
	
	@DeleteMapping("/deleteStudent/studentId/{studentId}")
	public String deleteStudent(@PathVariable("studentId") int id) {
		return studentService.deleteStudent(id);
	}
	
	@GetMapping("/findStudent/studentId/{studentId}")
	public String getStudentById(@PathVariable("studentId") int id) {
		return studentService.getStudentById(id);
	}
	
	@GetMapping("/findAllStudent")
	public List<Student> getAllStudent(){
		return studentService.getAllStudent();
	}
	
	@GetMapping("/findAllStudent/gretherThan")
	public List<Student> gretherMarks() {
		return studentService.gretherMarks();
	}
}
