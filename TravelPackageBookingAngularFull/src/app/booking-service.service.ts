import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class BookingServiceService {
  path_addBooking="http://localhost:9091/booking/addBooking"
  path_getAllBooking="http://localhost:9091/booking/viewAllBooking"
  constructor(private client:HttpClient) { }

  addbooking(addNew:Booking):Observable<string>
  {
    return this.client.post(this.path_addBooking,addNew,{responseType: 'text'})
  }
  getAllBookings()
  {
    return this.client.get<Booking[]>(this.path_getAllBooking)
  }
  cancelBooking(bookingId:number):Observable<string>
  {
    return this.client.put("http://localhost:9091/booking/cancelBooking/"+bookingId,{}).pipe(
      map(response => response as string))
  }
}

export class Booking{
  bookingId:number
  startDate:string
  endDate:string
  status:string
  packageId:number
  paymentId:number
  userId:number
  noOfPeople:number
  constructor(bookingId:number,startDate:string,endDate:string,status:string,packageId:number,paymentId:number,userId:number,noOfPeople:number)
  {
    this.bookingId=bookingId
    this.startDate=startDate
    this.endDate=endDate
    this.status=status
    this.packageId=packageId
    this.paymentId=paymentId
    this.userId=userId
    this.noOfPeople=noOfPeople
  }
}
