import { CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ViewPackageComponent } from '../view-package/view-package.component';
import { LoginService } from '../login.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-travelpackage',
  imports: [RouterLink,CurrencyPipe,ViewPackageComponent,FormsModule  ],
  standalone:true,
  templateUrl: './travelpackage.component.html',
  styleUrl: './travelpackage.component.css'
})
export class TravelpackageComponent implements OnInit{
  searchType:string;
  searchValue:any
  packages:travelpackage[]
  package:travelpackage
  packageId:number
  
  error: any;
  constructor(private viewPackage:LoginService,private router:Router)
  {
    
  }
  
  ngOnInit(): void {
    this.viewAllPackage()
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
  }
  
  viewPackagesByReview()
  {
    this.viewPackage.viewAllPackageByReviews().subscribe(response => this.handleSuccessfulResponse(response));
    
  }
  search() 
  {
    if (this.searchType === 'place') {
        this.packages = this.packages.filter(pkg => pkg.place.toLowerCase().includes(this.searchValue.toLowerCase()));
        console.log(this.searchType,this.searchValue)
            this.viewPackage.viewAllPackageByPlace(this.searchValue).subscribe(response => this.handleSuccessfulResponse(response));

    } 
    else if (this.searchType === 'price') {
        this.packages = this.packages.filter(pkg => 
            pkg.price <= Number(this.searchValue));
            console.log(this.searchType,this.searchValue)

            this.viewPackage.viewAllPackageByPrice(this.searchValue).subscribe(response => this.handleSuccessfulResponse(response));
    }
    
  }
  viewMore(id:number)
  {
    this.router.navigate(['/viewpackage'], { state: { packageId: id } });
  }
  doBooking(id:number,price:number)
  {
    this.router.navigate(['/booking'], { state: { packageId: id, packagePrice: price}});
  }
  


}
  

export class travelpackage{
  packageId:number;
  availability:number;
  category:string;
  inclusions:string;
  noOfDays:number;
  place:string;
  price:number;
  travelPackageName:string;
  image:string
  userId:number

  constructor(packageeId:number,availability:number,category:string,inclusions:string,noOfDays:number,place:string,price:number,travelPackageName:string,image:string,userId:number)
  {
    this.packageId=packageeId;
    this.availability=availability;
    this.category=category;
    this.inclusions=inclusions;
    this.noOfDays=noOfDays;
    this.place=place;
    this.price=price;
    this.travelPackageName=travelPackageName;
    this.image=image
    this.userId=userId
  }

}





