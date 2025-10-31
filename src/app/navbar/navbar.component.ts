import { ParseError } from '@angular/compiler';
import { Component, DoCheck, OnInit } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {

  constructor(public api : ApiService) {}
  public usernamedata:any


  ngOnInit(): void {
    this.getbasketitems();
    this.api.userInfo.subscribe(user => {
      
    this.usernamedata = user.customerName
    })
    this.api.cartlenght.subscribe(data => {
      this.basketlenght = data;
    })
  }
  public basketlenght:any;

  getbasketitems(){
    this.api.getCartList().subscribe((data:any) => {
      this.basketlenght = data.length;
    })
  }

  removeinfoitem(){
    // localStorage.removeItem('registrationData') ;
    this.api.userInfo.next("")
  }





  public myDay: Date = new Date() 
  public commingdatasoon:any
  
//  commingdata(){
//   let localstoragesaved = localStorage.getItem('registrationData');
//   this.commingdatasoon = localstoragesaved
//   let parsedUser = this.commingdatasoon;
//   let username = parsedUser.customerName;
//   this.usernamedata = username
  
 
//  }


}
