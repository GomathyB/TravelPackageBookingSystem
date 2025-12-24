import { Component } from '@angular/core';
import { Booking, BookingServiceService } from '../booking-service.service';
import { Review, ReviewServiceService } from '../review-service.service';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MailNotify, Payment, PaymentServiceService } from '../payment-service.service';


@Component({
  selector: 'managepackages',
  imports: [CommonModule,FormsModule,NgClass],
  templateUrl: './manage-packages.component.html',
  styleUrl: './manage-packages.component.css'
})
export class ManagePackagesComponent {
  bookings:Booking[]
  activeTab: string = 'booked';
  // paid:Payment[]
  reviews:Review[]
  payments:Payment[]
  newMsg:MailNotify= { recipient: '', subject: '', message: '' }

  constructor(private reviewService:ReviewServiceService,private bookingService:BookingServiceService,private paymentService:PaymentServiceService)
  {
    this.getReviews()
    this.getBookings()
    this.getPayments()
  }
  // this.reviews=this.reviewService.getAllReviews();
  public getReviews()
  {
    this.reviewService.getAllReviews().subscribe(response=>{
      console.log(response)
      this.reviews=response
    })
    
  }
  // Inside your component's .ts file (e.g., your-component.component.ts)

  getStars(rating: number): string {
    return '<i class="fa-solid fa-star"></i>'.repeat(rating) + '<i class="fa-regular fa-star"></i>'.repeat(5 - rating);
  }

  public getBookings()
  {
    this.bookingService.getAllBookings().subscribe(response=>{
      console.log(response)
      this.bookings=response
      
    })
    
  }
  public getPayments()
    {
      this.paymentService.getAllPayments().subscribe(response=>{
        console.log(response)
        this.payments=response
        console.log(this.payments)
      })
    }

    public notifyMail()
    {
      console.log(this.newMsg)
      this.newMsg.recipient="gomathybaskaran04@gmail.com"
      this.newMsg.subject="Pack2Go Reminder to make payment"
      this.newMsg.message="Please complete your payment process to confirm your travel package booking"
      console.log(this.newMsg)
      // this.paymentService.notifyUser(this.newMsg).subscribe(response=>console.log(response))
      alert("Mail Notification ")
    }
}
