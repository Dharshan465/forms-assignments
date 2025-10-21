import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-registration',
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-registration.html',
  styleUrl: './employee-registration.css'
})
export class EmployeeRegistration {
  employee:any = { fullName: '', email: '', department: '', gender: '', terms: false };

  departments: string[] = ['HR', 'IT', 'Finance', 'Sales'];

  onSubmit(empForm:any) {
    if(empForm.valid){
    console.log("Form Submitted: ", this.employee);
    alert("Registration Successful for " + this.employee.fullName);
    empForm.reset();
    }
    else{
      alert("Please fill the form correctly."); 
  }
}
}
