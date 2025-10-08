import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl="http://localhost:3000/items";

  private http=inject(HttpClient);

  getItems():Observable<Item[]>{
    return this.http.get<Item[]>(this.apiUrl);
  }

}
