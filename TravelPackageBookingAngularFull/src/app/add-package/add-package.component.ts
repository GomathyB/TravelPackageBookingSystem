import { Component, platformCore } from '@angular/core';
import { travelpackage, TravelpackageComponent } from '../travelpackage/travelpackage.component';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LoginService } from '../login.service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'addpackage',
  imports: [TravelpackageComponent,RouterLink,CurrencyPipe,RouterOutlet,FormsModule,CommonModule],
  standalone:true,
  templateUrl: './add-package.component.html',
  styleUrl: './add-package.component.css'
})
export class AddPackageComponent {

  error: any;
  packages:travelpackage[]=[]
  // addPackage:travelpackage
  selectedPackage={
     travelPackageName:'',
     place:'',
     price:null,
     noOfDays:null,
     inclusions:'',
     category:'',
     availability:null,
     packageId:null,
     image:'',
     userId:null
  }
  addPackage={
    travelPackageName:'',
    place:'',
    price:null,
    noOfDays:null,
    inclusions:'',
    category:'',
    availability:null,
    packageId:null,
    image:'',
    userId:null
 }
  updatePackage: any={};
  userId=Number(localStorage.getItem("userId"))
 
  
  constructor(private packageService:LoginService){
    this.viewAllPackage()
  }
  viewAllPackage()
  {
   
     this.packageService.viewAll().subscribe(response => this.handleSuccessfulResponse(response),
    //  error => { this.error = error.message }
   );
  }
  handleSuccessfulResponse(response) {
    console.log(response)
    this.packages = response;
  }
  deletePackage(id:number)
  {
    //confirm("Are you sure, you want to delete? "+id)
    this.packageService.deletePackage(id).subscribe(response=>console.log(response))
    alert("Travel package with id: "+id+" is successfully deleted")
    window.location.reload();
    
  }

  add(form:NgForm)
  {
    this.addPackage.travelPackageName=form.value.travelPackageName
    this.addPackage.category=form.value.category
    this.addPackage.inclusions=form.value.inclusions
    this.addPackage.place=form.value.place
    this.addPackage.price=form.value.price
    this.addPackage.image=form.value.image
    this.addPackage.availability=form.value.availability
    this.addPackage.noOfDays=form.value.noOfDays
    this.addPackage.userId=Number(localStorage.getItem("userId"));
    console.log(form.value)
    this.packageService.addPackage(this.addPackage).subscribe(response=>
      {
        console.log(response)
        if(response=='Travel Package added successfully!!')
         {
      alert("Travel Package added successfully!!")
      window.location.reload();
      }
      })
    
  }
  edit(travel:travelpackage)
  {
    this.selectedPackage={...travel};
  }
  update(form:NgForm)
  {
    if(this.selectedPackage)
    {
      // alert(id);
      //  this.updatePackage=form.value
      alert(this.selectedPackage.packageId)
      this.selectedPackage.packageId=this.selectedPackage.packageId
      this.selectedPackage.travelPackageName=form.value.travelPackageName
      this.selectedPackage.inclusions=form.value.inclusions
      this.selectedPackage.category=form.value.category
      this.selectedPackage.place=form.value.place
      this.selectedPackage.price=form.value.price
      this.selectedPackage.availability=form.value.availability
      this.selectedPackage.noOfDays=form.value.noOfDays
      this.selectedPackage.image=form.value.image
      this.selectedPackage.userId=  Number(localStorage.getItem("userId"));


      console.log("Update function")
      this.packageService.updatePackage(this.selectedPackage).subscribe(response=>console.log(response))
      alert("Updated package successfully")
      window.location.reload();
      console.log("Update done")
      

    }
  }
  
}