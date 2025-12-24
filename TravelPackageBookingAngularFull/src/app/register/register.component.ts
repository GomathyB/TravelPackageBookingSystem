import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { RouterLink } from '@angular/router';
import { LoginService } from '../login.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  constructor(private userRegister:LoginService){}
  validate_register(form:NgForm)
  {
    console.log("User registering")
    this.userRegister.register(form.value).subscribe(response=>{console.log(response)
      alert(response)
    })
  }
}
