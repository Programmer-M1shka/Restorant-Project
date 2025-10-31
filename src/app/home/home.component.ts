import { Component,Input,OnInit, input,  } from '@angular/core';
import { ApiService } from '../api.service';
import { NgToastService } from 'ng-angular-popup';
import { BaskedopnService } from '../baskedopn.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { log } from 'node:console';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
range: any;
p:number = 1;
itemsPerPage:number = 15;



  constructor(public apiServ: ApiService, private toast: NgToastService,public spinner:NgxSpinnerService) {}
  ngOnInit(): void {
    this.openspinner();
    this.showAllFoods();
    this.showCategories();
   
  }

  public foodList: any;
  public categories: any;
  public exactFood!: number;
  public spicIndex: any;
  public nutsIndex: string = '';
  public vegetarianIndex: string = '';



  openspinner(){
    this.spinner.show()
    setTimeout(() => {
      this.spinner.hide()
    }, 1300);
  }





  
  showCategories() {
    this.apiServ.getCategories().subscribe((data) => {
      this.categories = data;
    });
  }

  filterByCategory(foodId: number) {
    this.exactFood = foodId;
    this.apiServ.getFoodByCategory(foodId).subscribe((data: any) => {
      this.foodList = data.products;
    });
  }

  filterByInputs() {
    this.apiServ
      .getFoodsByFilter(this.vegetarianIndex, this.nutsIndex, this.spicIndex)
      .subscribe((data) => {
        this.foodList = data;
      });
  }

  showAllFoods() {
    this.exactFood = 0;
    this.apiServ.getAllFoods().subscribe((data) => {
      this.foodList = data;

      
      
    });
  }

showcardList(){
  this.apiServ.getCartList().subscribe((data:any) => {
   
    
  })
}



  addToCart(foodId: number, foodPrice: string) {
    let userPrompt = Number(prompt("შეიყვანეთ რაოდენობა")) 
    this.apiServ.postFood({
      quantity: userPrompt,
      price: foodPrice,
      productId: foodId,
    }).subscribe({
      next: () => {
        this.showcardList()
        this.toast.info({detail:"INFO",summary:'წარმატებით დაემატა კალათაში 🛒 ', duration:3000});
       this.apiServ.getCartList().subscribe((data:any) => {
        this.apiServ.cartlenght.next(data.length)
        
        
       })
      },
      error: () => {
        alert("Some error happened!!!")
      }
    });
  }
  



  
}
