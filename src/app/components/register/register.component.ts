import { Component } from '@angular/core';
import { UserRegisterRequest } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  public userForm: UserRegisterRequest = {
    username: '',
    password: ''
  };

  constructor(private userService: UserService){ }

  public onSubmit(): void{
    this.userService.register(this.userForm).subscribe({
      next: (response) => {
        console.log("User registered successfully:", response);
        alert("Registration successful! Please log in.");
      },
      error: (error) => {
        console.error("Error registering user:", error);
        alert("Registration failed. Please try again.");
      }
    });
  }

}
