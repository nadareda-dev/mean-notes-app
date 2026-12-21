import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Note } from '../../services/note';

@Component({
  selector: 'app-notes',
  imports: [CommonModule, FormsModule],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
})
export class Notes implements OnInit {

  notes: any[] = [];

  title = "";
  content = "";

  isEditing = false;
  editingId = "";

  isAdmin = false;

  constructor(
    private noteService: Note,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.tokenRole() === "admin";
    this.getNotes();
  }

  // Read the role out of the JWT so the admin link only shows for admins
  tokenRole(): string {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        return "";
      }

      const payload = token.split(".")[1]
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      return JSON.parse(atob(payload)).role || "";

    } catch {

      return "";

    }

  }

  // Admin Dashboard
  goToAdmin() {

    this.router.navigate(["/admin"]);

  }

  // Get All Notes
  getNotes() {

    this.noteService.getNotes().subscribe({

      next: (res: any) => {

        this.notes = res;

        // No zone.js change detection here, so refresh the view by hand.
        this.cdr.detectChanges();

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  // Add Note
  addNote() {

    if (!this.title.trim() || !this.content.trim()) {

      alert("Add a title and a note first");

      return;

    }

    const note = {
      title: this.title,
      content: this.content
    };

    this.noteService.addNote(note).subscribe({

      next: () => {

        alert("Note Added Successfully");

        this.title = "";
        this.content = "";

        this.getNotes();

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  // Edit Note
  editNote(note: any) {

    this.title = note.title;
    this.content = note.content;

    this.editingId = note._id;
    this.isEditing = true;

  }

  // Update Note
  updateNote() {

    if (!this.title.trim() || !this.content.trim()) {

      alert("Add a title and a note first");

      return;

    }

    const note = {
      title: this.title,
      content: this.content
    };

    this.noteService.updateNote(this.editingId, note).subscribe({

      next: () => {

        alert("Note Updated Successfully");

        this.title = "";
        this.content = "";

        this.isEditing = false;
        this.editingId = "";

        this.getNotes();

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  // Delete Note
  deleteNote(id: string) {

    if (!confirm("Are you sure you want to delete this note?")) {
      return;
    }

    this.noteService.deleteNote(id).subscribe({

      next: () => {

        alert("Note Deleted Successfully");

        this.getNotes();

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  // Logout
  logout() {

    localStorage.removeItem("token");

    this.router.navigate(["/login"]);

  }

}
