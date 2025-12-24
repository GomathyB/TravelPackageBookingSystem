import { Component, OnInit } from '@angular/core';
import { LoginService, UserDetails } from '../login.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
    users:UserDetails[]=[]
    constructor(private userService:LoginService)
    {
        
    }
    ngOnInit(): void {
      this.viewAllUser()
    }
    viewAllUser()
    {
      this.userService.getAllUsers().subscribe(response=>{console.log(response)
        // alert(response)
        this.users=response
        console.log(this.users)
        })
    }
    
}
