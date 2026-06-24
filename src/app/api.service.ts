import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getOrganizations() {
  return this.http.get(`${this.baseUrl}/organizations`, {
    responseType: 'json'
  });
}

getRatings() {
  return this.http.get(`${this.baseUrl}/ratings`, {
    responseType: 'json'
  });
}

getReviews() {
  return this.http.get(`${this.baseUrl}/reviews`, {
    responseType: 'json'
  });
}
}