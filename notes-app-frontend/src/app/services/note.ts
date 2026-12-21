import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
const API_BASE =
  window.location.port === '4200' ? 'http://localhost:3000' : '/api';

export class Note {

  constructor(private http: HttpClient) {}

  getHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('token')}`
      })
    };
  }

  // Get All Notes
  getNotes(): Observable<any> {

    return this.http.get(
      `${API_BASE}/notes`,
      this.getHeaders()
    );

  }

  // Add Note
  addNote(note: any): Observable<any> {

    return this.http.post(
      `${API_BASE}/notes`,
      note,
      this.getHeaders()
    );

  }

  // Update Note
  updateNote(id: string, note: any): Observable<any> {

    return this.http.put(
      `${API_BASE}/notes/${id}`,
      note,
      this.getHeaders()
    );

  }

  // Delete Note
  deleteNote(id: string): Observable<any> {

    return this.http.delete(
      `${API_BASE}/notes/${id}`,
      this.getHeaders()
    );

  }

}
