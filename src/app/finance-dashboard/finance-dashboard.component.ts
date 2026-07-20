import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-finance-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './finance-dashboard.component.html',
  styleUrls: ['./finance-dashboard.component.css']
})
export class FinanceDashboardComponent implements OnInit {

  pendingOrganizations: any[] = [];
  approvedOrganizations: any[] = [];

  pendingRatings: any[] = [];
  approvedRatings: any[] = [];

  selectedSection = 'organizations';

  showRatingForm = false;
  submittingRating = false;

  successMessage = '';
  errorMessage = '';

  rating = {
    organizationId: null as number | null,
    score: null as number | null,
    ratingCategory: '',
    remarks: ''
  };

  ratingCategories: string[] = [
    'Financial Stability',
    'Customer Support',
    'Digital Banking',
    'Security',
    'Transparency',
    'Service Quality'
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loadPendingOrganizations();
    this.loadApprovedOrganizations();
    this.loadPendingRatings();
    this.loadApprovedRatings();
  }

  selectSection(section: string): void {
    this.selectedSection = section;
    this.successMessage = '';
    this.errorMessage = '';
  }

  loadPendingOrganizations(): void {
    this.api.getPendingOrganizations().subscribe({
      next: response => {
        this.pendingOrganizations = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  loadApprovedOrganizations(): void {
    this.api.getApprovedOrganizations().subscribe({
      next: response => {
        this.approvedOrganizations = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  loadPendingRatings(): void {
    this.api.getPendingRatings().subscribe({
      next: response => {
        this.pendingRatings = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  loadApprovedRatings(): void {
    this.api.getApprovedRatings().subscribe({
      next: response => {
        this.approvedRatings = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  approveOrganization(id: number): void {
    const confirmed = confirm(
      'Approve this organization?'
    );

    if (!confirmed) {
      return;
    }

    this.api.approveOrganization(id).subscribe({
      next: response => {
        this.successMessage =
          `${response.organizationName} approved successfully.`;

        this.loadPendingOrganizations();
        this.loadApprovedOrganizations();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Organization approval failed.';
      }
    });
  }

  rejectOrganization(id: number): void {
    const reason = prompt(
      'Enter rejection reason'
    );

    if (!reason?.trim()) {
      return;
    }

    this.api
      .rejectOrganization(id, reason.trim())
      .subscribe({
        next: response => {
          this.successMessage =
            `${response.organizationName} rejected.`;

          this.loadPendingOrganizations();
        },
        error: error => {
          this.errorMessage =
            error.error?.message ||
            'Organization rejection failed.';
        }
      });
  }

  openRatingForm(
    organizationId: number
  ): void {

    this.rating = {
      organizationId,
      score: null,
      ratingCategory: '',
      remarks: ''
    };

    this.showRatingForm = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  closeRatingForm(form?: NgForm): void {
    this.showRatingForm = false;
    this.submittingRating = false;

    if (form) {
      form.resetForm();
    }

    this.rating = {
      organizationId: null,
      score: null,
      ratingCategory: '',
      remarks: ''
    };
  }

  submitRating(form: NgForm): void {
    if (
      form.invalid ||
      this.submittingRating ||
      this.rating.organizationId === null ||
      this.rating.score === null
    ) {
      return;
    }

    if (
      this.rating.score < 1 ||
      this.rating.score > 5
    ) {
      this.errorMessage =
        'Score must be between 1 and 5.';
      return;
    }

    this.submittingRating = true;

    this.api.addRating(this.rating).subscribe({
      next: response => {
        this.successMessage =
          `Rating created successfully. ` +
          `Status: ${response.status}`;

        this.closeRatingForm(form);
        this.loadPendingRatings();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Unable to add rating.';

        this.submittingRating = false;
      }
    });
  }

  approveRating(id: number): void {
    this.api.approveRating(id).subscribe({
      next: () => {
        this.successMessage =
          'Rating approved successfully.';

        this.loadPendingRatings();
        this.loadApprovedRatings();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Rating approval failed.';
      }
    });
  }

  rejectRating(id: number): void {
    this.api.rejectRating(id).subscribe({
      next: () => {
        this.successMessage =
          'Rating rejected successfully.';

        this.loadPendingRatings();
        this.loadApprovedRatings();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Rating rejection failed.';
      }
    });
  }

  getRating(
    organizationId: number
  ): string | number {

    const rating = this.approvedRatings.find(
      item =>
        Number(item.organizationId) ===
        Number(organizationId)
    );

    return rating ? rating.score : 'Not Set';
  }

  getOrganizationName(
    organizationId: number
  ): string {

    const organization =
      this.approvedOrganizations.find(
        item =>
          Number(item.id) ===
          Number(organizationId)
      );

    return organization
      ? organization.organizationName
      : `Organization ${organizationId}`;
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}