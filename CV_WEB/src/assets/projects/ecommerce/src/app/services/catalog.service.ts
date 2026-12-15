import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { ProductMetadata } from '../data/product-metadata';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  constructor(
    private http: HttpClient
  ) {}

  getProducts(): Observable<ProductMetadata[]> {


    return this.http.get<ProductMetadata[]>(
      'https://ecommerce-api-8q2d.onrender.com/api/catalog'
    );

  }

}