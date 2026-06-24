import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrgrepDashboardComponent } from './orgrep-dashboard.component';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

describe('OrgrepDashboardComponent', () => {

  let component: OrgrepDashboardComponent;
  let fixture: ComponentFixture<OrgrepDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrgrepDashboardComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(OrgrepDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});