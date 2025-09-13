import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'   
})
export class EventService {
  private BASE_URL = 'https://beta-api.itwcrm.com';

  constructor(private http: HttpClient) {}

  getProjectOwners(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/admin/users/project-owners`, {
      headers: { 'x-authorization-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NDE0LCJ1c2VyX2lkIjo0MTQsInVzZXJFbWFpbCI6ImFrc2hheW9ydG9uMTBAZ21haWwuY29tIiwidXNlck5hbWUiOiJQbGFjZW1lbnQgT25lIiwiZGV2aWNlSWQiOiIiLCJyb2xlcyI6WyJBRE1JTiIsIlBPIl0sImlhdCI6MTc1NzY2NjYxMH0.OPeP0XAWkGVZW1flGNjy71MBD0pO3YcGvztDIEw_cwU' }
    });
  }

  getEvents(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/event/web/list`, {
      headers: { 'x-authorization-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NDE0LCJ1c2VyX2lkIjo0MTQsInVzZXJFbWFpbCI6ImFrc2hheW9ydG9uMTBAZ21haWwuY29tIiwidXNlck5hbWUiOiJQbGFjZW1lbnQgT25lIiwiZGV2aWNlSWQiOiIiLCJyb2xlcyI6WyJBRE1JTiIsIlBPIl0sImlhdCI6MTc1NzY2NjYxMH0.OPeP0XAWkGVZW1flGNjy71MBD0pO3YcGvztDIEw_cwU' }
    });
  }

  createEvent(payload: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/admin/events`, { events: [payload] }, {
      headers: { 'x-authorization-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NDE0LCJ1c2VyX2lkIjo0MTQsInVzZXJFbWFpbCI6ImFrc2hheW9ydG9uMTBAZ21haWwuY29tIiwidXNlck5hbWUiOiJQbGFjZW1lbnQgT25lIiwiZGV2aWNlSWQiOiIiLCJyb2xlcyI6WyJBRE1JTiIsIlBPIl0sImlhdCI6MTc1NzY2NjYxMH0.OPeP0XAWkGVZW1flGNjy71MBD0pO3YcGvztDIEw_cwU' }
    });
  }
}
