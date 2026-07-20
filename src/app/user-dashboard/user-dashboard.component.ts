import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {

  organizations: any[] = [];
  ratings: any[] = [];
  reviews: any[] = [];

  selectedOrganization: any = null;

  showReviewForm = false;
  submittingReview = false;

  successMessage = '';
  errorMessage = '';

  review = {
    organizationId: null as number | null,
    userId: 1,
    stars: null as number | null,
    comment: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loadOrganizations();
    this.loadRatings();
    this.loadReviews();
  }

  loadOrganizations(): void {
    this.api.getApprovedOrganizations().subscribe({
      next: response => {
        this.organizations = response;

        console.log(
          'Approved organizations:',
          this.organizations
        );
      },
      error: error => {
        console.error(
          'Unable to load approved organizations:',
          error
        );

        this.errorMessage =
          'Unable to load organizations.';
      }
    });
  }

  loadRatings(): void {
    this.api.getApprovedRatings().subscribe({
      next: response => {
        this.ratings = response;

        console.log(
          'Approved ratings:',
          this.ratings
        );
      },
      error: error => {
        console.error(
          'Unable to load approved ratings:',
          error
        );
      }
    });
  }

  loadReviews(): void {
    this.api.getApprovedReviews().subscribe({
      next: response => {
        this.reviews = response;

        console.log(
          'Approved reviews:',
          this.reviews
        );
      },
      error: error => {
        console.error(
          'Unable to load approved reviews:',
          error
        );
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

    const approvedReview = this.reviews.find(
      item =>
        Number(item.organizationId) ===
        Number(organizationId)
    );

    if (!approvedReview) {
      return 'No review available';
    }

    return (
      approvedReview.comment ||
      approvedReview.reviewText ||
      'No review available'
    );
  }

  openReviewForm(org: any): void {
    this.selectedOrganization = org;

    this.review = {
      organizationId: Number(org.id),
      userId: this.getLoggedInUserId(),
      stars: null,
      comment: ''
    };

    this.showReviewForm = true;
    this.successMessage = '';
    this.errorMessage = '';

    console.log(
      'Review form opened for:',
      this.review
    );
  }

  closeReviewForm(form?: NgForm): void {
    this.showReviewForm = false;
    this.selectedOrganization = null;
    this.submittingReview = false;

    if (form) {
      form.resetForm();
    }

    this.review = {
      organizationId: null,
      userId: this.getLoggedInUserId(),
      stars: null,
      comment: ''
    };
  }

submitReview(form: NgForm): void {
  console.log('Submit Review button clicked');
  console.log('Review object:', this.review);

  this.successMessage = '';
  this.errorMessage = '';

  if (this.submittingReview) {
    return;
  }

  if (this.review.organizationId === null) {
    this.errorMessage =
      'Organization ID is missing. Close and reopen the review form.';
    return;
  }

  if (
    this.review.stars === null ||
    Number(this.review.stars) < 1 ||
    Number(this.review.stars) > 5
  ) {
    this.errorMessage =
      'Please select stars between 1 and 5.';
    return;
  }

  if (!this.review.comment.trim()) {
    this.errorMessage =
      'Please enter a review comment.';
    return;
  }

  const payload = {
    organizationId: Number(
      this.review.organizationId
    ),
    userId: Number(this.review.userId),
    stars: Number(this.review.stars),
    comment: this.review.comment.trim()
  };

  console.log('Sending payload:', payload);

  this.submittingReview = true;

  this.api.addReview(payload).subscribe({
    next: response => {
      console.log('Review saved:', response);

      this.submittingReview = false;

      this.successMessage =
        `Review submitted successfully. Status: ${response.status}. ` +
        `Waiting for admin approval.`;

      this.showReviewForm = false;
      this.selectedOrganization = null;

      form.resetForm();

      this.review = {
        organizationId: null,
        userId: 1,
        stars: null,
        comment: ''
      };
    },

    error: error => {
      console.error(
        'Review submission error:',
        error
      );

      this.submittingReview = false;

      this.errorMessage =
        error.error?.message ||
        error.error?.error ||
        error.message ||
        'Unable to submit review.';
    }
  });
}
  private getLoggedInUserId(): number {

    const storedUserId =
      localStorage.getItem('userId');

    if (
      storedUserId &&
      !Number.isNaN(Number(storedUserId))
    ) {
      return Number(storedUserId);
    }

    /*
     * Temporary fallback until the authenticated
     * user's ID is stored during login.
     */
    return 1;
  }

  refreshDashboard(): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.loadDashboardData();
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/';
  }
}