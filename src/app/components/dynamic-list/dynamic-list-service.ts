import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { Observable } from 'rxjs';
import { Item } from '../../models/item';

@Injectable({
  providedIn: 'root'
})
export class DynamicListService {
  private apiService=inject(ApiService);

  getAllItems():Observable<Array<Item>>{
    return this.apiService.getItems();
  }
}
