import { Component, OnInit } from '@angular/core';
import { LoginComponent } from '../login/login.component';
import { Router, RouterLink } from '@angular/router';
import { RegisterComponent } from '../register/register.component';
import { LoginService } from '../login.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'header',
  imports: [LoginComponent,RouterLink,RegisterComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  userId: number 
  userRole: string=localStorage.getItem("userRole") 
  username:string=localStorage.getItem("userName")
  // logout()
  // {
  //   localStorage.removeItem("JWT")
  // }
  isLoggedIn=false
 
constructor(private router:Router,private authService:LoginService){
  if(localStorage.getItem("JWT"))
 {
    this.isLoggedIn=true
 }
}

 
logout()
 {
  this.authService.removeToken();
  this.isLoggedIn=false
  alert("logged out successfully")
  this.router.navigate(["/home"])
 }
}





