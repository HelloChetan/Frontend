import { Component, signal } from '@angular/core';
import { StudentComponent } from './student/student.component';
import { HttpClientModule } from '@angular/common/http'; 
import { MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent, HttpClientModule, MatSnackBarModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
  }
}
