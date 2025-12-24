import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Timestamp } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReviewServiceService {
  path_getAllReviews="http://localhost:9091/review/viewAllReview"
  path_addReview="http://localhost:9091/review/addReview"
  constructor(private client: HttpClient) {

   }

   public getAllReviews()
   {
    return this.client.get<Review[]>(this.path_getAllReviews)
   }
   public addReview(newReview)
   {
    return this.client.post(this.path_addReview,newReview,{responseType:'text'})
   }
}
export class Review{
  reviewId:number
  comment:string
  packageId:number
  rating:number
  timestamp:Date
  userId:number
  constructor(reviewId: number, comment: string, packageId: number, rating: number, timestamp: Date, userId: number) {
    this.reviewId = reviewId;
    this.comment = comment;
    this.packageId = packageId;
    this.rating = rating;
    this.timestamp = timestamp;
    this.userId = userId;
  }
}