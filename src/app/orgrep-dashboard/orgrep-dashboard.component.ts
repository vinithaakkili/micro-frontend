import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-orgrep-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './orgrep-dashboard.component.html',
  styleUrls: ['./orgrep-dashboard.component.css']
})
export class OrgrepDashboardComponent implements OnInit {

  organizations: any[] = [];

  showForm = false;
  submitting = false;

  successMessage = '';
  errorMessage = '';

  organization = {
    organizationName: '',
    registrationNumber: '',
    organizationType: '',
    email: '',
    phone: '',
    address: '',
    representativeName: '',
    representativeEmail: ''
  };

  criteria: string[] = [
    'Customer Support',
    'Digital Banking',
    'Financial Stability',
    'Security',
    'Transparency',
    'Service Quality'
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadOrganizations();
  }

  loadOrganizations(): void {
    this.api.getOrganizations().subscribe({
      next: response => {
        this.organizations = response;
      },
      error: error => {
        console.error(error);
        this.errorMessage =
          'Unable to load organizations.';
      }
    });
  }

  openRegistrationForm(): void {
    this.showForm = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  closeRegistrationForm(): void {
    this.showForm = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  registerOrganization(form: NgForm): void {
    if (form.invalid || this.submitting) {
      return;
    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.api
      .registerOrganization(this.organization)
      .subscribe({
        next: response => {
          this.successMessage =
            `Organization submitted successfully. ` +
            `Status: ${response.status}`;

          this.submitting = false;
          this.showForm = false;

          form.resetForm();

          this.organization = {
            organizationName: '',
            registrationNumber: '',
            organizationType: '',
            email: '',
            phone: '',
            address: '',
            representativeName: '',
            representativeEmail: ''
          };

          this.loadOrganizations();
        },
        error: error => {
          this.errorMessage =
            error.error?.message ||
            'Organization registration failed.';

          this.submitting = false;
        }
      });
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}