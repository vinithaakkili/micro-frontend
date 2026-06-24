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
export class AdminDashboardComponent implements OnInit {

  organizations: any[] = [];
  ratings: any[] = [];
  reviews: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getOrganizations().subscribe(res => this.organizations = res as any[]);
    this.api.getRatings().subscribe(res => this.ratings = res as any[]);
    this.api.getReviews().subscribe(res => this.reviews = res as any[]);
  }

  getRating(orgName: string) {
    const rating = this.ratings.find(r => r.organizationName === orgName);
    return rating ? rating.score : 'N/A';
  }

  getReview(orgName: string) {
    const review = this.reviews.find(r => r.organizationName === orgName);
    return review ? review.reviewText : 'No review';
  }

  logout() {
    localStorage.clear();
    window.location.href = '/';
  }
}