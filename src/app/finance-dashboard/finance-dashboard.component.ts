import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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

  pendingReviews: any[] = [];
  approvedReviews: any[] = [];

  selectedSection = 'organizations';

  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loadPendingOrganizations();
    this.loadApprovedOrganizations();

    this.loadPendingRatings();
    this.loadApprovedRatings();

    this.loadPendingReviews();
    this.loadApprovedReviews();
  }

  selectSection(section: string): void {
    this.selectedSection = section;
    this.successMessage = '';
    this.errorMessage = '';
  }

  loadPendingOrganizations(): void {
    this.api.getPendingOrganizations().subscribe({
      next: response => {
        this.pendingOrganizations =
          Array.isArray(response)
            ? response
            : [];
      },
      error: error => {
        console.error(
          'Unable to load pending organizations:',
          error
        );

        this.errorMessage =
          'Unable to load pending organizations.';
      }
    });
  }

  loadApprovedOrganizations(): void {
    this.api.getApprovedOrganizations().subscribe({
      next: response => {
        this.approvedOrganizations =
          Array.isArray(response)
            ? response
            : [];
      },
      error: error => {
        console.error(
          'Unable to load approved organizations:',
          error
        );

        this.errorMessage =
          'Unable to load approved organizations.';
      }
    });
  }

  loadPendingRatings(): void {
    this.api.getPendingRatings().subscribe({
      next: response => {
        this.pendingRatings =
          Array.isArray(response)
            ? response
            : [];
      },
      error: error => {
        console.error(
          'Unable to load pending ratings:',
          error
        );

        this.errorMessage =
          'Unable to load pending ratings.';
      }
    });
  }

  loadApprovedRatings(): void {
    this.api.getApprovedRatings().subscribe({
      next: response => {
        this.approvedRatings =
          Array.isArray(response)
            ? response
            : [];
      },
      error: error => {
        console.error(
          'Unable to load approved ratings:',
          error
        );

        this.errorMessage =
          'Unable to load approved ratings.';
      }
    });
  }

  loadPendingReviews(): void {
    this.api.getPendingReviews().subscribe({
      next: response => {
        this.pendingReviews =
          Array.isArray(response)
            ? response
            : [];
      },
      error: error => {
        console.error(
          'Unable to load pending reviews:',
          error
        );

        this.errorMessage =
          'Unable to load pending reviews.';
      }
    });
  }

  loadApprovedReviews(): void {
    this.api.getApprovedReviews().subscribe({
      next: response => {
        this.approvedReviews =
          Array.isArray(response)
            ? response
            : [];
      },
      error: error => {
        console.error(
          'Unable to load approved reviews:',
          error
        );

        this.errorMessage =
          'Unable to load approved reviews.';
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

    this.clearMessages();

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

    this.clearMessages();

    this.api
      .rejectOrganization(id, reason.trim())
      .subscribe({
        next: response => {
          this.successMessage =
            `${response.organizationName} rejected successfully.`;

          this.loadPendingOrganizations();
        },
        error: error => {
          this.errorMessage =
            error.error?.message ||
            'Organization rejection failed.';
        }
      });
  }

  approveRating(id: number): void {
    const confirmed = confirm(
      'Approve this rating?'
    );

    if (!confirmed) {
      return;
    }

    this.clearMessages();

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
    const confirmed = confirm(
      'Reject this rating?'
    );

    if (!confirmed) {
      return;
    }

    this.clearMessages();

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

  approveReview(id: number): void {
    const confirmed = confirm(
      'Approve this review?'
    );

    if (!confirmed) {
      return;
    }

    this.clearMessages();

    this.api.approveReview(id).subscribe({
      next: () => {
        this.successMessage =
          'Review approved successfully.';

        this.loadPendingReviews();
        this.loadApprovedReviews();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Review approval failed.';
      }
    });
  }

  rejectReview(id: number): void {
    const confirmed = confirm(
      'Reject this review?'
    );

    if (!confirmed) {
      return;
    }

    this.clearMessages();

    this.api.rejectReview(id).subscribe({
      next: () => {
        this.successMessage =
          'Review rejected successfully.';

        this.loadPendingReviews();
        this.loadApprovedReviews();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Review rejection failed.';
      }
    });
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

  getApprovedRating(
    organizationId: number
  ): string {

    const organizationRatings =
      this.approvedRatings.filter(
        item =>
          Number(item.organizationId) ===
          Number(organizationId)
      );

    if (organizationRatings.length === 0) {
      return 'N/A';
    }

    const validRatings =
      organizationRatings
        .map(item =>
          Number(
            item.score ??
            item.stars ??
            item.rating
          )
        )
        .filter(value =>
          !Number.isNaN(value)
        );

    if (validRatings.length === 0) {
      return 'N/A';
    }

    const total = validRatings.reduce(
      (sum, value) => sum + value,
      0
    );

    return (
      total / validRatings.length
    ).toFixed(1);
  }

  getApprovedReviewCount(
    organizationId: number
  ): number {

    return this.approvedReviews.filter(
      item =>
        Number(item.organizationId) ===
        Number(organizationId)
    ).length;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}