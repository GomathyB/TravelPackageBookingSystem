import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { TravelpackageComponent } from './travelpackage/travelpackage.component';
import { ViewPackageComponent } from './view-package/view-package.component';
import { LandingpageComponent } from './landingpage/landingpage.component';
import { AddPackageComponent } from './add-package/add-package.component';
import { BookingComponent } from './booking/booking.component';
import { ViewAccountActivityComponent } from './view-account-activity/view-account-activity.component';
import { ManagePackagesComponent } from './manage-packages/manage-packages.component';
import { AboutComponent } from './about/about.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AgentDashboardComponent } from './agent-dashboard/agent-dashboard.component';
import { CustomerDashboardComponent } from './customer-dashboard/customer-dashboard.component';
import { RazorPayComponent } from './razor-pay/razor-pay.component';
import { UserListComponent } from './user-list/user-list.component';
import { adminGuard, agentGuard, customerGuard } from './auth.guard';
export const routes: Routes = [
    {path:"",component:LandingpageComponent},
    {path:"login",component:LoginComponent},
    {path:"register",component:RegisterComponent},
    {path:"travelpackage",component:TravelpackageComponent,canActivate:[customerGuard]},
    {path:"viewpackage",component:ViewPackageComponent,canActivate:[customerGuard]},
    {path:"home",component:HomeComponent},
    {path:"addpackage",component:AddPackageComponent,canActivate:[agentGuard]},
    {path:"booking",component:BookingComponent,canActivate:[customerGuard]},
    {path:"accountActivity",component:ViewAccountActivityComponent,canActivate:[customerGuard]},
    {path:"managePackages",component:ManagePackagesComponent,canActivate:[agentGuard]},
    {path:"about",component:AboutComponent},
    {path:"adminDashboard",component:AdminDashboardComponent,canActivate:[adminGuard]},
    {path:"agentDashboard",component:AgentDashboardComponent,canActivate:[agentGuard]},
    {path:"customerDashboard",component:CustomerDashboardComponent,canActivate:[customerGuard]},
    {path:"pay",component:RazorPayComponent,canActivate:[customerGuard]},
    {path:"users",component:UserListComponent,canActivate:[adminGuard]}
  
];
