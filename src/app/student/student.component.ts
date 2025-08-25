import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Student, StudentService } from './student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit {
  form: FormGroup;
  students: Student[] = [];
  selectedStudent: Student | null = null;
  isEditing = false;
  isViewing = false;
  showStudentList = false;
  cities = ['Bhusawal', 'Jalgaon', 'Mumbai', 'Pune'];

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar, private studentService: StudentService) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      city: ['', Validators.required],
      address: ['', Validators.required],
      birth_date: ['', Validators.required],
      is_active: [false]
    });
  }

  ngOnInit(): void {
    this.loadStudents();
  }

  showMessage(message: string): void {
  this.snackBar.open(message, 'Close', {
    duration: 3000,
    horizontalPosition: 'right',   // can be 'start' | 'center' |'end'| 'left'| 'right'
    verticalPosition: 'top',       // can be 'top' | 'bottom'
  });
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe(data => {this.students = data;});
  }



  toggleStudentList(): void {
  this.showStudentList = !this.showStudentList;
  if (this.showStudentList) {
    this.loadStudents(); // refresh data when showing
  }
  }


  addStudent(): void {
    this.selectedStudent = null;
    this.isEditing = true;
    this.isViewing = false;
    this.form.reset({ is_active: false });
  }

  editStudent(student: Student): void {
    this.selectedStudent = student;
    this.isEditing = true;
    this.isViewing = false;
    this.form.patchValue(student);
    
  }

  viewStudent(student: Student): void {
    this.selectedStudent = student;
    this.isViewing = true;
    this.isEditing = false;
    this.form.patchValue(student);
  }

  cancel(): void {
    this.isEditing = false;
    this.isViewing = false;
    this.selectedStudent = null;
    this.form.reset({ is_active: false });
  }



// submit(): void {
//   if (this.form.invalid) {
//     this.form.markAllAsTouched();
//     this.loadStudents();  
//     return;
//   }
//   const studentData = this.form.value as Student;

//   if (this.isEditing && this.selectedStudent) {
//     this.studentService.updateStudent(this.selectedStudent.id!, studentData).subscribe(() => {
//       this.loadStudents();
//      // reload updated list
//       this.cancel();  // reset form and flags only after reload       
//     });
//   } else {
//     this.studentService.addStudent(studentData).subscribe(() => {
//       if (this.showStudentList) {
//         this.studentService.getStudents().subscribe(data => {
//           this.students = data; // update students with fresh data
//           this.reset();  
//           this.cancel(); 
//         });
//       } else {
//         this.reset();
//         this.cancel();
//       }
//     });
//   }
// }

// Using local update instead of relying on reload.

  submit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
    }

    const studentData = this.form.value as Student;

    if (this.isEditing && this.selectedStudent) {
      this.studentService.updateStudent(this.selectedStudent.id!, studentData).subscribe((updated) => {
        // Update locally
        const index = this.students.findIndex(s => s.id === this.selectedStudent!.id);
        if (index > -1) {
          this.students[index] = { ...this.students[index], ...studentData };
        }
        this.showMessage('Student updated successfully!');
        this.cancel();
      });
      } else {
        this.studentService.addStudent(studentData).subscribe((newStudent) => {
          this.students.push(newStudent);
          this.showMessage('Student added successfully!');
          this.cancel();
        });
      }
  }

  reset(): void {
    if (this.isEditing && this.selectedStudent) {
      this.form.patchValue(this.selectedStudent);
    } else {
      this.form.reset({ is_active: false });
    }
  }

  deleteStudent(student: Student): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(student.id!).subscribe(() => {
        // Remove the student locally from the array
        this.students = this.students.filter(s => s.id !== student.id);

        // Reset form if necessary
        if (this.isEditing && this.selectedStudent) {
          this.form.patchValue(this.selectedStudent);
          this.form.reset({ is_active: false });
        } else {
          this.form.reset({ is_active: false });
        }
        this.showMessage('Student deleted successfully!');
      });
    } else {
      this.loadStudents();
    }
  }
}
