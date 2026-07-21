import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly baseUrl =
    'http://localhost:8080';

  constructor(
    private readonly http: HttpClient
  ) {}

  // ================= ORGANIZATIONS =================

  getOrganizations() {
    return this.http.get<any[]>(
      `${this.baseUrl}/organizations`
    );
  }

  getPendingOrganizations() {
    return this.http.get<any[]>(
      `${this.baseUrl}/organizations/pending`
    );
  }

  getApprovedOrganizations() {
    return this.http.get<any[]>(
      `${this.baseUrl}/organizations/approved`
    );
  }

  getRejectedOrganizations() {
    return this.http.get<any[]>(
      `${this.baseUrl}/organizations/rejected`
    );
  }

  registerOrganization(data: any) {
    return this.http.post<any>(
      `${this.baseUrl}/organizations/register`,
      data
    );
  }

  approveOrganization(id: number) {
    return this.http.put<any>(
      `${this.baseUrl}/organizations/${id}/approval`,
      {
        decision: 'APPROVE'
      }
    );
  }

  rejectOrganization(
    id: number,
    reason: string
  ) {
    return this.http.put<any>(
      `${this.baseUrl}/organizations/${id}/approval`,
      {
        decision: 'REJECT',
        rejectionReason: reason
      }
    );
  }

  // ================= RATINGS =================

  getRatings() {
    return this.http.get<any[]>(
      `${this.baseUrl}/ratings`
    );
  }

  getPendingRatings() {
    return this.http.get<any[]>(
      `${this.baseUrl}/ratings/pending`
    );
  }

  getApprovedRatings() {
    return this.http.get<any[]>(
      `${this.baseUrl}/ratings/approved`
    );
  }

  getRatingsByOrganization(
    organizationId: number
  ) {
    return this.http.get<any[]>(
      `${this.baseUrl}/ratings/organization/${organizationId}`
    );
  }

  addRating(data: any) {
    return this.http.post<any>(
      `${this.baseUrl}/ratings`,
      data
    );
  }

  approveRating(id: number) {
    return this.http.put<any>(
      `${this.baseUrl}/ratings/${id}/approve`,
      {}
    );
  }

  rejectRating(id: number) {
    return this.http.put<any>(
      `${this.baseUrl}/ratings/${id}/reject`,
      {}
    );
  }

  // ================= REVIEWS =================

  getReviews() {
    return this.http.get<any[]>(
      `${this.baseUrl}/reviews`
    );
  }

  getPendingReviews() {
    return this.http.get<any[]>(
      `${this.baseUrl}/reviews/pending`
    );
  }

  getApprovedReviews() {
    return this.http.get<any[]>(
      `${this.baseUrl}/reviews/approved`
    );
  }

  getReviewsByOrganization(
    organizationId: number
  ) {
    return this.http.get<any[]>(
      `${this.baseUrl}/reviews/organization/${organizationId}`
    );
  }

  addReview(data: any) {
    return this.http.post<any>(
      `${this.baseUrl}/reviews`,
      data
    );
  }

  approveReview(id: number) {
    return this.http.put<any>(
      `${this.baseUrl}/reviews/${id}/approve`,
      {}
    );
  }

  rejectReview(id: number) {
    return this.http.put<any>(
      `${this.baseUrl}/reviews/${id}/reject`,
      {}
    );
  }
}