import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Booking, BookingServiceService } from '../booking-service.service';
import { Payment, PaymentServiceService } from '../payment-service.service';
import { CommonModule, CurrencyPipe, NgClass } from '@angular/common';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'accountactivity',
  imports: [RouterLink,CurrencyPipe,NgClass,CommonModule],
  templateUrl: './view-account-activity.component.html',
  styleUrl: './view-account-activity.component.css'
})
export class ViewAccountActivityComponent {
   allBookings:Booking[]
   bookings:Booking[]
   allPayments:Payment[]
   payments:Payment[]
   activeSection: 'booked' | 'paid' = 'booked'; 

   

   userId = Number(localStorage.getItem("userId"));

   constructor(private bookingService:BookingServiceService, private paymentService:PaymentServiceService)
   {
    this.getBookings()
    this.getPayments()
   }
   showSection(section: 'booked' | 'paid'): void {
    this.activeSection = section;
  }
   public getBookings()
    {
      this.bookingService.getAllBookings().subscribe(response=>{
        console.log(response)
        this.allBookings=response
        this.bookings=this.allBookings.filter(book=>book.userId===this.userId)
      console.log("Inside filter booking")
      console.log(this.allBookings)
      console.log(this.bookings)
      })
      
      
    }
    public getPayments()
    {
      this.paymentService.getAllPayments().subscribe(response=>{
        console.log(response)
        this.allPayments=response
        this.payments=this.allPayments.filter(pay=>pay.userId===this.userId)
      console.log("Inside filter booking")
      console.log(this.payments)
      })
    }
    cancelBooking(bookingId)
    {
      const confirmed=confirm("Are you sure you want to cancel the booking "+bookingId)
      if(confirmed)
      {
        this.bookingService.cancelBooking(bookingId).subscribe(response=>{console.log(response)})
        alert("Booking Cancelled")
        window.location.reload()
      }
      else
      {
        
      }
    }
    
    
  }

