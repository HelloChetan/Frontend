import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface Student {
  id?: number;
  name: string;
  city: string;
  address: string;
  birth_date: string;
  is_active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'https://backend-q6oy.onrender.com/api/students/';

  constructor(private http: HttpClient) { }

  // Get all students
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  // Get one student by ID (optional)
  getStudent(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}${id}/`);
  }

  // Add a new student
  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  // Update existing student by ID
  updateStudent(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}${id}/`, student);
  }

  // Delete student by ID
  deleteStudent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}/`);
  }
}
