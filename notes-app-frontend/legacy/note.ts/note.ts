import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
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
      'http://localhost:3000/notes',
      this.getHeaders()
    );

  }

  // Add Note
  addNote(note: any): Observable<any> {

    return this.http.post(
      'http://localhost:3000/notes',
      note,
      this.getHeaders()
    );

  }

  // Update Note
  updateNote(id: string, note: any): Observable<any> {

    return this.http.put(
      `http://localhost:3000/notes/${id}`,
      note,
      this.getHeaders()
    );

  }

  // Delete Note
  deleteNote(id: string): Observable<any> {

    return this.http.delete(
      `http://localhost:3000/notes/${id}`,
      this.getHeaders()
    );

  }

}
