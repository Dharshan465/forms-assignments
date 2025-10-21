import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-profile-update',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-profile-update.html',
  styleUrls: ['./employee-profile-update.css']
})
export class EmployeeProfileUpdate implements OnInit {
  profileForm!: FormGroup;
  submittedData: any | null = null; // To display submitted data as JSON

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      empId: ['', [Validators.required, EmployeeProfileUpdate.empIdValidator]],
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      doj: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(10000), Validators.max(200000)]],
    });
  }

  static empIdValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value as string;
    if (value && !value.startsWith('EMP')) {
      return { invalidId: true };
    }
    return null;
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.submittedData = this.profileForm.value;
      console.log('Form Submitted:', this.profileForm.value);
    } else {
      // Mark all fields as touched to display validation errors
      this.profileForm.markAllAsTouched();
      alert('Please correct the form errors before submitting.');
    }
  }

  onReset(): void {
    this.profileForm.reset();
    this.submittedData = null;
  }

  // Helper to get form controls for easier access in template
  get f() { return this.profileForm.controls; }
}
