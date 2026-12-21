import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Admin } from '../../services/admin';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {

  users: any[] = [];
  notes: any[] = [];

  constructor(
    private adminService: Admin,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getUsers();
    this.getNotes();
  }

  // Get All Users
  getUsers() {

    this.adminService.getUsers().subscribe({

      next: (res: any) => {

        this.users = res;

        this.cdr.detectChanges();

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  // Get All Notes
  getNotes() {

    this.adminService.getAllNotes().subscribe({

      next: (res: any) => {

        this.notes = res;

        this.cdr.detectChanges();

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  // Delete Any Note
  deleteNote(id: string) {

    if (!confirm("Are you sure you want to delete this note?")) {
      return;
    }

    this.adminService.deleteAnyNote(id).subscribe({

      next: () => {

        alert("Note Deleted Successfully");

        this.getNotes();

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  // Back To My Notes
  goToNotes() {

    this.router.navigate(["/notes"]);

  }

  // Logout
  logout() {

    localStorage.removeItem("token");

    this.router.navigate(["/login"]);

  }

}
