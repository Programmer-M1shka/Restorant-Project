import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrl: './contactus.component.css'
})
export class ContactusComponent {

  constructor(public toast: NgToastService) {}
  public contactus: FormGroup = new FormGroup({
      userEmail: new FormControl('', [
        Validators.required,
        Validators.email,
      ]),
      MobileNumber: new FormControl('', [
        Validators.required,
          Validators.minLength(0),
          Validators.maxLength(9)
        
      ]),
      saxeli: new FormControl('', [
        Validators.required,
         
      ]),
      gvari: new FormControl('', [
        Validators.required,
        
        
      ]),
    });
    
  submitData(){
  if(this.contactus.valid){
    const Contactusdata = this.contactus.value;
    localStorage.setItem('ContactUsinfo', JSON.stringify(Contactusdata));
    this.toast.info({detail:"INFO",summary:'გაიგზავნა ინფორმაცია',duration:2000, position: 'topRight'});
  }
  else{
      this.toast.error({detail:"ERROR",summary:'შეიყვანეთ ინფორმაცია !',sticky:true});
    }
    
  }
 
  }

