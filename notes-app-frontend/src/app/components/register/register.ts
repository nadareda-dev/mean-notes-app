import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

  name = "";
  email = "";
  password = "";

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {

    if (localStorage.getItem("token")) {

      this.router.navigate(["/notes"]);

    }

  }

  register() {

    const user = {

      name: this.name,
      email: this.email,
      password: this.password

    };

    this.auth.register(user).subscribe({

      next: () => {

        alert("Registered Successfully");

        this.router.navigate(["/login"]);

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  goToLogin() {

    this.router.navigate(["/login"]);

  }

}