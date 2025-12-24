import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PackagedataService {
  private selectedPackageSource = new BehaviorSubject<travelpackage | null>(null);
  selectedPackage$: Observable<travelpackage | null> = this.selectedPackageSource.asObservable();

  private showViewPackageSource = new BehaviorSubject<boolean>(false);
  showViewPackage$: Observable<boolean> = this.showViewPackageSource.asObservable();
  
  constructor() { }

  viewPackageDetails(packageData: travelpackage) {
    this.selectedPackageSource.next(packageData);
    this.showViewPackageSource.next(true); // Indicate that ViewpackageComponent should be shown
  }
}
class travelpackage{
  packageId:number;
  availability:number;
  category:string;
  inclusions:string;
  no_of_days:number;
  place:string;
  price:number;
  name:string;
}