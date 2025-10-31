import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { error } from 'console';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../api.service';



@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent  {

constructor(   private toast: NgToastService, public route:Router, public service: ApiService ) {}

public registration: FormGroup = new FormGroup({
  customerName: new FormControl('', [
    Validators.required,
    Validators.minLength(4),
  ]),
  customerEmail: new FormControl('', [
    Validators.required,
   
    Validators.email

  ]),
  customerPassword: new FormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]),
  
  

});

submitData() {
  if (this.registration.valid) {
    this.route.navigate(["/"])
    const formData = this.registration.value;
    this.service.userInfo.next(formData)
      localStorage.setItem('registrationData', JSON.stringify(formData));
    this.toast.success({ detail: "SUCCESS", summary: 'თქვენ წარმატებით დარეგისტრილდით ✅ !' });
  }
   else {
    this.toast.error({ detail: "ERROR", summary: 'შეიყვანეთ მონაცემები' });
  }
}

}



