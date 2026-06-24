import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  organizations: any[] = [];
  ratings: any[] = [];
  reviews: any[] = [];

  selectedTab: string = 'organizations';
  searchText: string = '';
  loading: boolean = true;

  role: string = '';

  constructor(private api: ApiService) {}

  ngOnInit() {

    this.role = localStorage.getItem('role') || 'USER';

    this.loadData();
  }

  loadData() {

    this.loading = true;

    this.api.getOrganizations().subscribe(res => {
      this.organizations = res as any[];
      this.loading = false;
    });

    this.api.getRatings().subscribe(res => {
      this.ratings = res as any[];
    });

    this.api.getReviews().subscribe(res => {
      this.reviews = res as any[];
    });
  }

  selectTab(tab: string) {
    this.selectedTab = tab;
  }

  getRating(orgName: string): any {

    const found = this.ratings.find(
      (r: any) => r.organizationName === orgName
    );

    return found ? found.score : 'N/A';
  }

  getAverageRating(): string {

    if (this.ratings.length === 0) {
      return '0';
    }

    const total = this.ratings.reduce(
      (sum, r) => sum + r.score,
      0
    );

    return (total / this.ratings.length).toFixed(1);
  }

  getTopRated(): any {

    if (this.ratings.length === 0) {
      return null;
    }

    return this.ratings.reduce((prev, current) =>
      prev.score > current.score ? prev : current
    );
  }

  filteredOrganizations() {

    return this.organizations.filter(org =>
      org.organizationName
        .toLowerCase()
        .includes(this.searchText.toLowerCase())
    );
  }

  // ROLE METHODS

  isAdmin(): boolean {
    return this.role === 'ADMIN';
  }

  isFinance(): boolean {
    return this.role === 'FINANCE';
  }

  isOrgRep(): boolean {
    return this.role === 'ORG_REP';
  }

  isUser(): boolean {
    return this.role === 'USER';
  }

  logout() {

    localStorage.clear();

    window.location.href = '/login';
  }
}