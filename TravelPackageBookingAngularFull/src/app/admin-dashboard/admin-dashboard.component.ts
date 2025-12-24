import { Component } from '@angular/core';
import { LoginService, UserDetails } from '../login.service';
import { Payment, PaymentServiceService } from '../payment-service.service';
import { travelpackage } from '../travelpackage/travelpackage.component';
import { Booking, BookingServiceService } from '../booking-service.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  users:UserDetails[]=[]
  userCount:number
  payments:Payment[]=[]
  agentUserCount:number
  customerCount:number
  paymentCount:number
  packages:travelpackage[]=[]
  packageCount:number
  error: any;
  bookings:Booking[]=[]
  recentBookings:Booking[]=[]
      constructor(private userService:LoginService,private paymentService:PaymentServiceService,private viewPackage:LoginService,private bookingService:BookingServiceService)
      {
          
      }
      ngOnInit(): void {
        this.viewAllUser()
        this.getPayments()
        this.viewAllPackage()
        this.getBookings()
        
      }
      viewAllUser()
      {
        this.userService.getAllUsers().subscribe(response=>{console.log(response)
          // alert(response)
          this.users=response
          this.filter()
          console.log(this.users)
          this.userCount=this.users.length
        console.log(this.userCount)

          })
      }
      filter()
      {
        this.agentUserCount=this.users.filter(user => user.roles === 'Travel_Agent').length
        this.customerCount=this.users.filter(user => user.roles === 'Customer').length
      }
      public getPayments()
      {
        this.paymentService.getAllPayments().subscribe(response=>{
          console.log(response)
          this.payments=response
          console.log(this.payments)
          this.paymentCount=this.payments.reduce((sum, payment) => sum + payment.amount, 0);
        })
      }
      viewAllPackage()
      {
   
          this.viewPackage.viewAll().subscribe(response => this.handleSuccessfulResponse(response),
          error => { this.error = error.message }
        );
    }
    handleSuccessfulResponse(response) {
      console.log(response)
      this.packages = response;
      this.packageCount=this.packages.length
    }
    public getBookings()
    {
        this.bookingService.getAllBookings().subscribe(response=>{
          console.log(response)
          this.bookings=response
          this.recentBookings = this.bookings.slice(-3);
          console.log(this.recentBookings)
          
        })
    
    }
}
