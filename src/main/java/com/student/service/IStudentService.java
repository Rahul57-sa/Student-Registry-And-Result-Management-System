package com.student.service;

import java.util.List;

import com.student.entity.Student;

public interface IStudentService {

	public String createStudent(Student student);
	public String updateStudent(Student student);
	public String deleteStudent(int id);
	public String getStudentById(int id);
	public List<Student> getAllStudent();
	
	// display recored > 75 %
	public List<Student> gretherMarks();
	
}
