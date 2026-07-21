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

  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.errorMessage = '';

    this.loadOrganizations();
    this.loadRatings();
    this.loadReviews();
  }

  loadOrganizations(): void {
    this.api.getOrganizations().subscribe({
      next: response => {
        this.organizations =
          Array.isArray(response)
            ? response
            : [];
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

  loadRatings(): void {
    this.api.getRatings().subscribe({
      next: response => {
        this.ratings =
          Array.isArray(response)
            ? response
            : [];
      },

      error: error => {
        console.error(
          'Unable to load ratings:',
          error
        );

        this.errorMessage =
          'Unable to load ratings.';
      }
    });
  }

  loadReviews(): void {
    this.api.getReviews().subscribe({
      next: response => {
        this.reviews =
          Array.isArray(response)
            ? response
            : [];
      },

      error: error => {
        console.error(
          'Unable to load reviews:',
          error
        );

        this.errorMessage =
          'Unable to load reviews.';
      }
    });
  }

  get totalApprovedOrganizations(): number {
    return this.organizations.filter(
      organization =>
        organization.status === 'APPROVED'
    ).length;
  }

  get totalPendingOrganizations(): number {
    return this.organizations.filter(
      organization =>
        organization.status === 'PENDING'
    ).length;
  }

  get totalRejectedOrganizations(): number {
    return this.organizations.filter(
      organization =>
        organization.status === 'REJECTED'
    ).length;
  }

  get totalApprovedRatings(): number {
    return this.ratings.filter(
      rating =>
        rating.status === 'APPROVED'
    ).length;
  }

  get totalPendingRatings(): number {
    return this.ratings.filter(
      rating =>
        rating.status === 'PENDING'
    ).length;
  }

  get totalRejectedRatings(): number {
    return this.ratings.filter(
      rating =>
        rating.status === 'REJECTED'
    ).length;
  }

  get totalApprovedReviews(): number {
    return this.reviews.filter(
      review =>
        review.status === 'APPROVED'
    ).length;
  }

  get totalPendingReviews(): number {
    return this.reviews.filter(
      review =>
        review.status === 'PENDING'
    ).length;
  }

  get totalRejectedReviews(): number {
    return this.reviews.filter(
      review =>
        review.status === 'REJECTED'
    ).length;
  }

  get averageRating(): string {
    const approvedRatings =
      this.ratings.filter(
        rating =>
          rating.status === 'APPROVED' &&
          this.getRatingValue(rating) > 0
      );

    if (approvedRatings.length === 0) {
      return 'N/A';
    }

    const total = approvedRatings.reduce(
      (sum, rating) =>
        sum + this.getRatingValue(rating),
      0
    );

    return (
      total / approvedRatings.length
    ).toFixed(1);
  }

  getRating(
    organizationId: number
  ): string {

    const organizationRatings =
      this.ratings.filter(
        item =>
          Number(item.organizationId) ===
            Number(organizationId) &&
          item.status === 'APPROVED'
      );

    if (organizationRatings.length === 0) {
      return 'N/A';
    }

    const validRatings =
      organizationRatings.filter(
        rating =>
          this.getRatingValue(rating) > 0
      );

    if (validRatings.length === 0) {
      return 'N/A';
    }

    const total = validRatings.reduce(
      (sum, rating) =>
        sum + this.getRatingValue(rating),
      0
    );

    return (
      total / validRatings.length
    ).toFixed(1);
  }

  getReview(
    organizationId: number
  ): string {

    const review = this.reviews.find(
      item =>
        Number(item.organizationId) ===
          Number(organizationId) &&
        item.status === 'APPROVED'
    );

    if (!review) {
      return 'No approved review';
    }

    return (
      review.comment ||
      review.reviewText ||
      'No approved review'
    );
  }

  getReviewCount(
    organizationId: number
  ): number {

    return this.reviews.filter(
      item =>
        Number(item.organizationId) ===
          Number(organizationId) &&
        item.status === 'APPROVED'
    ).length;
  }

  getRatingCount(
    organizationId: number
  ): number {

    return this.ratings.filter(
      item =>
        Number(item.organizationId) ===
          Number(organizationId) &&
        item.status === 'APPROVED'
    ).length;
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

  getStatusClass(
    status: string
  ): string {

    if (status === 'APPROVED') {
      return 'approved';
    }

    if (status === 'REJECTED') {
      return 'rejected';
    }

    return 'pending';
  }

  private getRatingValue(
    rating: any
  ): number {

    return Number(
      rating.score ??
      rating.stars ??
      rating.rating ??
      0
    );
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}