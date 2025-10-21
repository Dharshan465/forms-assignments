import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeRegistration } from "./components/employee-registration/employee-registration";
import { EmployeeProfileUpdate } from './components/employee-profile-update/employee-profile-update';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmployeeRegistration, EmployeeProfileUpdate],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('forms-assignments');
}
