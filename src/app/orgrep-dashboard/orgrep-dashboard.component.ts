import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-orgrep-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orgrep-dashboard.component.html',
  styleUrls: ['./orgrep-dashboard.component.css']
})
export class OrgrepDashboardComponent implements OnInit {

  organizations: any[] = [];

  criteria: string[] = [
    'Customer Support',
    'Digital Banking',
    'Financial Stability',
    'Security',
    'Transparency',
    'Service Quality'
  ];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getOrganizations().subscribe(res => this.organizations = res as any[]);
  }

  logout() {
    localStorage.clear();
    window.location.href = '/';
  }
}