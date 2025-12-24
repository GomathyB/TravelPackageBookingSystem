import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { travelpackage } from './travelpackage/travelpackage.component';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})

export class LoginService {
  path="http://localhost:9091/auth/authenticate"
  path_register="http://localhost:9091/auth/new"
  path_viewAllPackages="http://localhost:9091/travelPackage/viewAllPackage"
  path_DeletePackage="http://localhost:9091/travelPackage/deletePackageById/30"
  path_addPackage="http://localhost:9091/travelPackage/addpackage"
  path_updatePackage="http://localhost:9091/travelPackage/updatePackage"
  path_viewPackageByReviews="http://localhost:9091/travelPackage/viewPacakgeBySortedReview"
  path_viewPackageByPlace="http://localhost:9091/travelPackage/viewPacakageByPlace/"
  path_viewPackageByPriceLess="http://localhost:9091/travelPackage/viewPackageByPriceLessOrEqual/"
  path_getPackageById="http://localhost:9091/travelPackage/viewPackageById/"
  path_getAllUsers="http://localhost:9091/auth/getAllUsers"
  userId:number
  userRole:string
  constructor(private client: HttpClient) { }
   
  public authenticate_User(authUser:User):Observable<string>
  {
    console.log("Inside autheticate")
    console.log(authUser)
    return this.client.post(this.path, authUser, { responseType: 'text' });
    
  }
  public register(registerUser:RegisterUser):Observable<string>
  {
    return this.client.post(this.path_register,registerUser,{responseType: 'text'})
  }
  public viewAll()
  {
    console.log("Inside the login Service")
    // const token = localStorage.getItem("JWT");
 
    
    // console.log(headers)
    return this.client.get<travelpackage>(this.path_viewAllPackages)
  }

  public deletePackage(id:number):Observable<string>
  {
    return this.client.delete("http://localhost:9091/travelPackage/deletePackageById/"+id,{responseType:'text'})
  }
  public addPackage(addNew:travelpackage):Observable<string>
  {
    return this.client.post(this.path_addPackage,addNew,{responseType: 'text'})
  }
  public updatePackage(addNew:travelpackage):Observable<string>
  {
    return this.client.put(this.path_updatePackage,addNew,{responseType: 'text'})
  }

  public viewAllPackageByReviews()
  {
    return this.client.get<travelpackage>(this.path_viewPackageByReviews)
  }
  public viewAllPackageByPlace(searchValue:any)
  {
    return this.client.get<travelpackage>("http://localhost:9091/travelPackage/viewPacakageByPlace/"+searchValue);
  }
  public viewAllPackageByPrice(searchValue:any)
  {
    return  this.client.get<travelpackage>("http://localhost:9091/travelPackage/viewPackageByPriceLessOrEqual/"+searchValue)
  }
  public viewPackageById(packageId:number)
  {
    return this.client.get<travelpackage>("http://localhost:9091/travelPackage/viewPackageById/"+packageId)
  }
  getJWT():string
  {
    return localStorage.getItem("JWT")
  }
  removeToken()
  {
    localStorage.removeItem("JWT")
  }
  getAllUsers()
  {
    return this.client.get<UserDetails[]>(this.path_getAllUsers)
  }
}

export class User{
  username:string
  password:string
  constructor( username: string,  password: string) {
    this.username=username
    this.password=password
  }
}

export class RegisterUser{
    username:string
    email:string
    password:string
    roles:string
    constructor(username: string,email:string,  password: string,roles:string)
    {
      this.username=username
      this.email=email
      this.password=password
      this.roles=roles
    }
  }

  export class UserDetails{
    name:string
    roles:string
    email:string
    password:string

    constructor(name:string,roles:string,email:string,password:string)
    {
      this.name=name
      this.roles=roles
      this.email=email
      this.password=password
    }
  }

  
  

  

  

  

