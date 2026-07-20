import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent
  implements OnInit {

  organizations: any[] = [];
  ratings: any[] = [];
  reviews: any[] = [];

  pendingReviews: any[] = [];

  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loadOrganizations();
    this.loadRatings();
    this.loadReviews();
    this.loadPendingReviews();
  }

  loadOrganizations(): void {
    this.api.getOrganizations().subscribe({
      next: response => {
        this.organizations = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  loadRatings(): void {
    this.api.getApprovedRatings().subscribe({
      next: response => {
        this.ratings = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  loadReviews(): void {
    this.api.getApprovedReviews().subscribe({
      next: response => {
        this.reviews = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  loadPendingReviews(): void {
    this.api.getPendingReviews().subscribe({
      next: response => {
        this.pendingReviews = response;
      },
      error: error => {
        console.error(error);
      }
    });
  }

  getRating(
    organizationId: number
  ): string | number {

    const rating = this.ratings.find(
      item =>
        Number(item.organizationId) ===
        Number(organizationId)
    );

    return rating ? rating.score : 'N/A';
  }

  getReview(
    organizationId: number
  ): string {

    const review = this.reviews.find(
      item =>
        Number(item.organizationId) ===
        Number(organizationId)
    );

    if (!review) {
      return 'No review';
    }

    return review.comment ||
      review.reviewText ||
      'No review';
  }

  getOrganizationName(
    organizationId: number
  ): string {

    const organization =
      this.organizations.find(
        item =>
          Number(item.id) ===
          Number(organizationId)
      );

    return organization
      ? organization.organizationName
      : `Organization ${organizationId}`;
  }

  approveReview(id: number): void {
    this.api.approveReview(id).subscribe({
      next: () => {
        this.successMessage =
          'Review approved successfully.';

        this.loadPendingReviews();
        this.loadReviews();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Review approval failed.';
      }
    });
  }

  rejectReview(id: number): void {
    this.api.rejectReview(id).subscribe({
      next: () => {
        this.successMessage =
          'Review rejected successfully.';

        this.loadPendingReviews();
      },
      error: error => {
        this.errorMessage =
          error.error?.message ||
          'Review rejection failed.';
      }
    });
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}