import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PaymentServiceService {
  path_getAllPayment="http://localhost:9091/payment/viewAllPayment"
  path_addPayment="http://localhost:9091/payment/addPayment"
  path_notify="http://localhost:4009/email/send?recipient=gomathybaskaran04@gmail.com&subject=TravelPackageBooking&message=booked"
  constructor(private client:HttpClient) {

   }
   getAllPayments()
     {
       return this.client.get<Payment[]>(this.path_getAllPayment)
     }
    addPayment(pay:Payment)
    {
      return this.client.post(this.path_addPayment,pay,{responseType:'text'})
    }


    public notifyUser(newMsg)
    {
        return this.client.post(this.path_notify,newMsg,{responseType:'text'})
    }
}

export class Payment{
  paymentId:number
  bookingId:number
  amount:number
  status:string
  paymentMethod:string
  userId:number

  constructor(paymentId:number,bookingId:number,amount:number,status:string,paymentMethod:string,userId:number)
  {
    this.paymentId=paymentId
    this.bookingId=bookingId
    this.amount=amount
    this.status=status
    this.paymentMethod=paymentMethod
    this.userId=userId
  }
}

export class MailNotify{
  recipient:string
  subject:string
  message:string

  constructor(recipient:string,subject:string,message:string)
  {
    this.recipient=recipient
    this.subject=subject
    this.message=message
  }
}
