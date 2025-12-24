import { CanActivateFn } from '@angular/router';

export const agentGuard: CanActivateFn = (route, state) => {
  if(localStorage.getItem("userRole")=='Travel_Agent')
  { 
    return true;
  }
  else{
    return false
  }
};
export const customerGuard: CanActivateFn = (route, state) => {
  if(localStorage.getItem("userRole")=='Customer')
  { 
    return true;
  }
  else{
    return false
  }
};
export const adminGuard: CanActivateFn = (route, state) => {
  if(localStorage.getItem("userRole")=='Admin')
  { 
    return true;
  }
  else{
    return false
  }
};
export const loginGuard: CanActivateFn = (route, state) => {
  if(localStorage.getItem("JWT"))
  { 
    return true;
  }
  else{
    return false
  }
};
