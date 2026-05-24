import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  products:Product[]=[]
  constructor(private productService:ProductService)
  {
  }

  ngOnInit()
  {
      this.productService.getProducts()
      .subscribe({
        next:(data)=>this.products=data
      })
  }

}
