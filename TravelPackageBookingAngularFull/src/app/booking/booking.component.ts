import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { Booking, BookingServiceService } from '../booking-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'booking',
  imports: [FormsModule,RouterLink,CommonModule],
  standalone:true,
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent implements OnInit{
  noOfPeople:number
  startDate:Date
  endDate:Date
  amount:number=0
  noOfDays:number=0
  packageId:number
  price:number
  userId: number 
  userRole: string 
  newBooking: Booking;
  booked:boolean=false
  bookedId:number
  // startDate: string = ''; 
  // endDate: string = '';   
  // noOfPeople: number = 1; 
  // amount: number = 0;     

  today: string;
  constructor(private router: Router,private bookingService:BookingServiceService)
  {

    const navigation = this.router.getCurrentNavigation();
    this.packageId = navigation?.extras.state?.['packageId'];
    this.price = navigation?.extras.state?.['packagePrice'];
    this.today = new Date().toISOString().split('T')[0];
    console.log("Received Package ID:", this.packageId);
    this.newBooking = {
      bookingId: 0, // Default value
      paymentId: 0, // Default value
      startDate: '',
      endDate: '',
      noOfPeople: 0,
      userId: 0,
      packageId: 0,
      status: "Pending"
    };
    
    
    // alert(this.packageId+" "+this.price)
    
  }
  ngOnInit(): void {
    const token = localStorage.getItem("JWT");

    if (!token) {
      console.error("No token found in localStorage");
      // You would typically handle this scenario, e.g., redirect to login
    } else {
      // Direct decoding without try-catch
      const decoded = jwtDecode<JwtPayload>(token);

      this.userId = decoded.userId ?? -1;
      this.userRole = decoded.roles ?? 'No role found';

      console.log("ngOnInit: User ID from token:", this.userId);
      console.log("ngOnInit: User Role from token:", this.userRole);
    }
    
  }
 
  updateTotalAmount() {
    if (this.startDate && this.endDate) {
      const timeDiff = new Date(this.endDate).getTime() - new Date(this.startDate).getTime();
      this.noOfDays = Math.ceil(timeDiff / (1000 * 3600 * 24)); // Calculate the number of days
  
      if (this.noOfDays < 1) {
        this.noOfDays = 1; // Ensure at least 1 day is counted
      }
    } else {
      this.noOfDays = 1; // Default to 1 day if dates aren't set
    }
  
    this.amount = this.price * this.noOfPeople * this.noOfDays;
 
  }
  validateEndDate(): boolean {
    if (this.startDate && this.endDate) {
      return new Date(this.endDate) >= new Date(this.startDate);
    }
    return true; // Valid if either date is not yet selected
  }
  book(form:NgForm)
  {
    console.log(form.value)
    this.newBooking.startDate=new Date(form.value.startDate).toLocaleDateString('en-CA')
    this.newBooking.endDate=new Date(form.value.endDate).toLocaleDateString('en-CA')
    this.newBooking.noOfPeople=form.value.noOfPeople
    this.newBooking.userId=this.userId
    this.newBooking.packageId=this.packageId
    this.newBooking.status="Pending"
    console.log(this.newBooking)
    alert(this.noOfPeople)
    // this.bookingService.addbooking(this.newBooking)
    // console.log(form.value)
    this.bookingService.addbooking(this.newBooking).subscribe(response=>
      {
        console.log(response);
        // alert(response)
        if(response)
        {
          alert("Package Booked successfully")
          this.booked=true
          const parts = response.trim().split(' '); // Split by spaces, and trim to handle leading/trailing whitespace
        let lastElement = parts[parts.length - 1]; // Get the last element

        // Optional: Clean up any trailing punctuation (like a period '.')
        // This regex removes any non-digit characters from the end of the string
        lastElement = lastElement.replace(/\D+$/, '');

        const parsedBookingId = Number(lastElement); // Convert to a number
        this.bookedId=parsedBookingId
        console.log(parsedBookingId)
          // window.location.reload()
        }
        else{
          alert("Something went wrong")
        }
    
      })
  }

  pay()
  {
    this.router.navigate(['/pay'], { state: { packageId: this.packageId,amount:this.amount,bookedId:this.bookedId}});
  }
  
}
interface JwtPayload {
  roles?: string;
  userId?:number;
  // Add other fields if needed
}