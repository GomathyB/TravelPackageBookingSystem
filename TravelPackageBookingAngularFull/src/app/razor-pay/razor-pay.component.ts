import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { travelpackage } from '../travelpackage/travelpackage.component';
import { LoginService } from '../login.service';
import { CurrencyPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Payment, PaymentServiceService } from '../payment-service.service';

@Component({
  selector: 'app-razor-pay',
  imports: [CurrencyPipe],
  templateUrl: './razor-pay.component.html',
  styleUrl: './razor-pay.component.css'
})
export class RazorPayComponent {
  packageId:number
  payPackage:travelpackage
  amount:number
  payNew: Payment = { 
    bookingId: 0, 
    amount: 0,    
    status: '',   
    paymentMethod: '', 
    userId: 0,    
    paymentId: 0, 
  }
  bookedId:number
  constructor(private router:Router,private getPackage:LoginService,private http: HttpClient,private payService:PaymentServiceService)
  {
    const navigation = this.router.getCurrentNavigation();
    this.packageId = navigation?.extras.state?.['packageId'];
    this.amount = navigation?.extras.state?.['amount'];
    this.bookedId=navigation?.extras.state?.['bookedId']
    // this.payNew.bookingId=this.bookedId
    console.log(this.packageId)
    getPackage.viewPackageById(this.packageId).subscribe(response => {
      this.payPackage=response
      console.log(this.payPackage)
    });
  }
  openRazorpayUI() {
    // alert(this.bookedId)
    this.payNew.bookingId=this.bookedId
    this.payNew.amount=this.amount
    this.payNew.status="paid"
    this.payNew.paymentMethod="Razor pay"
    this.payNew.userId=Number(localStorage.getItem("userId"));
    console.log(this.payNew)
    this.payService.addPayment(this.payNew).subscribe(response=>{console.log(response)
      alert(response)
    })
    // alert("Razor pay")
    const options = {
      key: 'rzp_test_mMYCMsqoLV36CI', // use your Razorpay test key here
      amount: (this.amount*100), // amount in paise (50000 = ₹500)
      currency: 'INR',
      name: 'Demo Store',
      description: 'Test Transaction',
      handler: (response: any) => {
        alert('Payment successful! Payment ID: ' + response.razorpay_payment_id);
      },
      prefill: {
        name: 'John Doe',
        email: 'john.doe@example.com'
      },
      theme: {
        color: '#3399cc'
      }
    };
 
    const rzp = new (window as any).Razorpay(options);
    rzp.open();

    


  }

}
