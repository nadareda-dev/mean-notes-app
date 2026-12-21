import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_BASE =
  window.location.port === '4200' ? 'http://localhost:3000' : '/api';

@Injectable({
  providedIn: 'root'
})
export class Admin {

  constructor(private http: HttpClient) {}

  getHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('token')}`
      })
    };
  }

  // Get All Users
  getUsers(): Observable<any> {

    return this.http.get(
      `${API_BASE}/admin/users`,
      this.getHeaders()
    );

  }

  // Get All Notes (every user)
  getAllNotes(): Observable<any> {

    return this.http.get(
      `${API_BASE}/admin/notes`,
      this.getHeaders()
    );

  }

  // Delete Any Note
  deleteAnyNote(id: string): Observable<any> {

    return this.http.delete(
      `${API_BASE}/admin/notes/${id}`,
      this.getHeaders()
    );

  }

}
