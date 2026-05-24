import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


export interface Product{
   id:number,
   title: string,
   description:string,
   category:string,
   image:string,
   rating:{
    rate:number,
    count:number
   }
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClient :HttpClient) { }

  getProducts()
  {
     return this.httpClient.get<Product[]>("https://fakestoreapi.com/products")
  }
}
