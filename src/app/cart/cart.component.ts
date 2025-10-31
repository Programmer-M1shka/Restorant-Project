import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { NgToastService } from 'ng-angular-popup';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  apiServ: any;
 

  constructor(public service: ApiService, private toast: NgToastService,  public route:Router,public spinner:NgxSpinnerService ) {}
  ngOnInit(): void {
   this.showCartList()
   

  }

  public cartList:any


  showCartList() {
    this.service.getCartList().subscribe((data:any) => {
      this.cartList = data;
      this.globalprice()
 
    })
  }

  

  deleteMyItem(cartId: number) {
 
    this.service.deleteItem( cartId).subscribe({
      next: () => {
        this.showCartList()
        this.service.getCartList().subscribe((data:any) => {
          this.service.cartlenght.next(data.length)
          
          
        })
        this.spinner.show()
        
        this.toast.success({detail:"SUCCESS",summary:'წარმატებით წაიშალა ✅ !',duration:3000});
        this.showCartList()
        setTimeout(() => {
          this.spinner.hide()
        }, 500);
       
      },
      error: () => {
        this.toast.error({detail:"ERROR",summary:'Your Error Message',sticky:true});
      }
    })
  }
  increaseItem(item: any) {
    item.quantity++;
    this.globalprice()

    this.service.updateCart({
      quantity: item.quantity,
      price: item.product.prie,
      productId: item.product.id,
    }).subscribe();
  }

  decreaseItem(item:any) {
    if(item.quantity >= 2) {
      item.quantity--
      this.globalprice()
      this.service.updateCart({
        quantity: item.quantity,
        price: item.product.prie,
        productId: item.product.id,
      }).subscribe();
    } else {
      this.toast.info({detail:"INFO",summary:'1 პროდუქტი არის მინიმალური !',duration:3000});
    }
    
  }
  emptycard(){
    this.route.navigate(["/"])
  }
 
  public totalPrice: number = 0;
  globalprice(){
   this.totalPrice = 0;
  this.cartList.forEach((item:any)=>{
   this.totalPrice += item.product.price * item.quantity ;
 
  })
  }


}

