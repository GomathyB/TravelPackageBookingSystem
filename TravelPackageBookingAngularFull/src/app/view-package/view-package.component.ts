import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../login.service';
import { travelpackage } from '../travelpackage/travelpackage.component';
import { Review, ReviewServiceService } from '../review-service.service';
import { FormsModule, NgForm } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'viewpackage',
  imports: [RouterLink,FormsModule,CurrencyPipe],
  standalone:true,
  templateUrl: './view-package.component.html',
  styleUrl: './view-package.component.css'
})
export class ViewPackageComponent{
  rating:number
  comment:string
  packageId: number;
  userId:number
  userRole:string
  seletedTravelPackage:travelpackage
  ratingAvg:number
  // packages:travelpackage[]
  allReviews:Review[]
  newReview:Review
  reviews:Review[]
  constructor(private router: Router,private packageService:LoginService,private reviewService:ReviewServiceService) {
    this.newReview = {} as Review
    const navigation = this.router.getCurrentNavigation();
    this.packageId = navigation?.extras.state?.['packageId'];

    console.log("Received Package ID:", this.packageId);
    // alert(this.packageId)
    this.getPackageById(this.packageId);
    this.getReviews()
}


public getPackageById(packageeId)
{
    this.packageService.viewPackageById(packageeId).subscribe(response => this.handleSuccessfulResponse(response));
}
handleSuccessfulResponse(response) {
  console.log(response)
  this.seletedTravelPackage=response
}

public getReviews()
{
    this.reviewService.getAllReviews().subscribe(response=>{
      console.log(response)
      this.allReviews=response
      this.getReviewsByPackageId(this.seletedTravelPackage.packageId);
      
    })
    
}
getReviewsByPackageId(packageId)
{
  this.reviews = this.allReviews.filter(review =>review.packageId === packageId 
  );

}

getStars(rating: number): string {
  return '<i class="bi bi-star-fill" style="color:golden"></i>'.repeat(rating) + '<i class="bi bi-star" style="color:golden"></i>'.repeat(5 - rating);
}

doBooking(id:number,price:number)
  {
    this.router.navigate(['/booking'], { state: { packageId: id, packagePrice: price}});
  }

  submitReview(form:NgForm)
  {
    
    this.newReview.comment=form.value.comment
    this.newReview.rating=form.value.rating
    this.newReview.packageId=this.packageId
    this.newReview.userId=Number(localStorage.getItem("userId"))
    
    console.log(this.newReview)
    this.reviewService.addReview(this.newReview).subscribe(response=>{console.log(response)
    alert(response)
    })



  }
  
}



