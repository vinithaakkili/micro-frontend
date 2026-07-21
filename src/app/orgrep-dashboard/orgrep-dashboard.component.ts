import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  NgForm
} from '@angular/forms';
import { ApiService } from '../api.service';

interface OrganizationRegistration {
  organizationName: string;
  registrationNumber: string;
  organizationType: string;
  email: string;
  phone: string;
  address: string;
  representativeName: string;
  representativeEmail: string;
}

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
  formSubmitted = false;

  successMessage = '';
  errorMessage = '';

  organization: OrganizationRegistration =
    this.createEmptyOrganization();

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

  private createEmptyOrganization():
    OrganizationRegistration {
    return {
      organizationName: '',
      registrationNumber: '',
      organizationType: '',
      email: '',
      phone: '',
      address: '',
      representativeName: '',
      representativeEmail: ''
    };
  }

  loadOrganizations(): void {
    this.api.getOrganizations().subscribe({
      next: response => {
        this.organizations =
          Array.isArray(response) ? response : [];
      },
      error: error => {
        console.error(
          'Unable to load organizations:',
          error
        );

        this.errorMessage =
          'Unable to load organizations.';
      }
    });
  }

  openRegistrationForm(): void {
    this.showForm = true;
    this.formSubmitted = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  closeRegistrationForm(
    form?: NgForm
  ): void {
    this.showForm = false;
    this.formSubmitted = false;
    this.successMessage = '';
    this.errorMessage = '';

    form?.resetForm();

    this.organization =
      this.createEmptyOrganization();
  }

  allowOnlyNumbers(
    event: KeyboardEvent
  ): void {
    const allowedKeys = [
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
      'Home',
      'End'
    ];

    if (allowedKeys.includes(event.key)) {
      return;
    }

    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  registerOrganization(
    form: NgForm
  ): void {
    this.formSubmitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.trimFormValues();

    /*
     * Recalculate validity after trimming.
     */
    Object.values(form.controls).forEach(
      control => {
        control.updateValueAndValidity();
      }
    );

    if (form.invalid) {
      form.control.markAllAsTouched();

      this.errorMessage =
        'Please correct the highlighted fields.';

      return;
    }

    if (this.submitting) {
      return;
    }

    this.submitting = true;

    const registrationRequest = {
      ...this.organization
    };

    this.api
      .registerOrganization(
        registrationRequest
      )
      .subscribe({
        next: response => {
          this.successMessage =
            'Organization submitted successfully. ' +
            `Status: ${response?.status || 'PENDING'}`;

          this.submitting = false;
          this.showForm = false;
          this.formSubmitted = false;

          form.resetForm();

          this.organization =
            this.createEmptyOrganization();

          this.loadOrganizations();
        },

        error: error => {
          console.error(
            'Organization registration failed:',
            error
          );

          this.errorMessage =
            error?.error?.message ||
            error?.error?.error ||
            'Organization registration failed.';

          this.submitting = false;
        }
      });
  }

  private trimFormValues(): void {
    this.organization = {
      organizationName:
        this.organization.organizationName.trim(),

      registrationNumber:
        this.organization.registrationNumber.trim(),

      organizationType:
        this.organization.organizationType.trim(),

      email:
        this.organization.email
          .trim()
          .toLowerCase(),

      phone:
        this.organization.phone.trim(),

      address:
        this.organization.address.trim(),

      representativeName:
        this.organization.representativeName.trim(),

      representativeEmail:
        this.organization.representativeEmail
          .trim()
          .toLowerCase()
    };
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}