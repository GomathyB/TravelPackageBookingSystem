import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RegisterComponent } from '../register/register.component';
import { FormsModule, NgForm } from '@angular/forms';
import { LoginService, User } from '../login.service';
import { HeaderComponent } from '../header/header.component';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-login',
  imports: [RouterLink,RegisterComponent,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  // router: any;
  userId:number
  userRole:string
  username:string
  constructor(private authService:LoginService,private router:Router)
  {

  }
  validate(form:NgForm)
  {
    console.log("yiti")
    var username:string=form.value.username
    var password:string=form.value.password
    const user = new User(username,password)
    //this.authService.authenticate_User(user);
    this.authService.authenticate_User(user).subscribe(
      response => {
        console.log("Response from backend:", response);
        localStorage.setItem("JWT", response);
        alert("Logged in successfully!");
        const token = localStorage.getItem("JWT");
  
      if (!token) {
        console.error("No token found in localStorage");
        // You would typically handle this scenario, e.g., redirect to login
      } else {
        // Direct decoding without try-catch
        const decoded = jwtDecode<JwtPayload>(token);
  
        this.userId = decoded.userId ?? -1;
        this.userRole = decoded.roles ?? 'No role found';
        this.username=decoded.username??'undefined' ;
        // window.location.reload();
        console.log("ngOnInit: User ID from token:", this.userId);
        console.log("ngOnInit: User Role from token:", this.userRole);
        localStorage.setItem("userId", this.userId.toString());
        localStorage.setItem("userRole",this.userRole)
        localStorage.setItem("userName",this.username)
        // window.location.reload();
        this.router.navigate(['/home']);
        // window.location.reload();
        
        

      }
      },
      error => {
        console.log("Authentication failed:", error);
        alert("Invalid Credentials");
      }
    );
    
  }
}
interface JwtPayload {
  roles?: string;
  userId?:number;
  username?:string
  // Add other fields if needed
}
