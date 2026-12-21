import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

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

  login() {

    const user = {

      email: this.email,

      password: this.password

    };

    this.auth.login(user).subscribe({

      next: (res: any) => {

        localStorage.setItem("token", res.token);

        alert("Login Successfully");

        this.router.navigate(["/notes"]);

      },

      error: (err) => {

        alert(err.error.message);

      }

    });

  }

  goToRegister() {

    this.router.navigate(["/register"]);

  }

}
