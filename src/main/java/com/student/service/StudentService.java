package com.student.service;

import java.util.Iterator;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.student.entity.Student;
import com.student.repository.StudentRepository;

@Service
public class StudentService implements IStudentService {
	final StudentRepository studentRepository;

	StudentService(StudentRepository studentRepository) {
		this.studentRepository = studentRepository;
	}

	@Override
	public String createStudent(Student student) {
		studentRepository.save(student);
		return "student created";
	}
	
	@Override
	public String updateStudent(Student student) {
		studentRepository.save(student);
		return "student updated";
	}
	
	@Override
	public String deleteStudent(int id) {
		studentRepository.deleteById(id);
		return "student deleted";
	}
	
	@Override
	public String getStudentById(int id) {
		Optional<Student> optionalStudent = studentRepository.findById(id);
		if(optionalStudent.isPresent()) {
			Student student = optionalStudent.get();
			System.out.println(student);
		}
		return "student found";
	}
	
	@Override
	public List<Student> getAllStudent(){
		return studentRepository.findAll();
	}	
	
	@Override
	public List<Student> gretherMarks() {
		 return studentRepository.gretherMarks();
	  }
	
	}
	
