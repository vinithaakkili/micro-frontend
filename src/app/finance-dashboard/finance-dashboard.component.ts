import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-finance-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './finance-dashboard.component.html',
  styleUrls: ['./finance-dashboard.component.css']
})
export class FinanceDashboardComponent implements OnInit {

  organizations: any[] = [];
  ratings: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getOrganizations().subscribe(res => this.organizations = res as any[]);
    this.api.getRatings().subscribe(res => this.ratings = res as any[]);
  }

  getRating(orgName: string) {
    const rating = this.ratings.find(r => r.organizationName === orgName);
    return rating ? rating.score : 'Not Set';
  }

  logout() {
    localStorage.clear();
    window.location.href = '/';
  }
}