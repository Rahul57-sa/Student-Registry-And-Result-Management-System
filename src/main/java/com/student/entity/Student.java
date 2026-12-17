
package com.student.entity;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Student {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer student_id;
	@Column(nullable = false)
	private String student_name;
	@Column(unique = true , nullable = false)
	private String student_email;
	@Column(nullable = false)
	private String student_course;
	@Column(nullable = false)
	private double student_marks;
	
	

	public Integer getStudent_id() {
		return student_id;
	}

	public void setStudent_id(Integer student_id) {
		this.student_id = student_id;
	}

	public String getStudent_name() {
		return student_name;
	}

	public void setStudent_name(String student_name) {
		this.student_name = student_name;
	}
	
	public String getStudent_email() {
		return student_email;
	}

	public void setStudent_email(String student_email) {
		this.student_email = student_email;
	}

	public String getStudent_course() {
		return student_course;
	}

	public void setStudent_course(String student_course) {
		this.student_course = student_course;
	}

	public double getStudent_marks() {
		return student_marks;
	}

	public void setStudent_marks(double student_marks) {
		this.student_marks = student_marks;
	}

	
	
	@Override
	public String toString() {
		return "Student [student_id=" + student_id + ", student_name=" + student_name + ", student_email="
				+ student_email + ", student_course=" + student_course + ", student_marks=" + student_marks + "]";
	}

	public Student() {}

	public Student(Integer student_id, String student_name, String student_email, String student_course,
			double student_marks) {
		super();
		this.student_id = student_id;
		this.student_name = student_name;
		this.student_email = student_email;
		this.student_course = student_course;
		this.student_marks = student_marks;
	}



	
	
}
