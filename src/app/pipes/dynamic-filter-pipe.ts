import { Pipe, PipeTransform } from '@angular/core';
import { Item } from '../models/item';

@Pipe({
  name: 'dynamicFilter',
  standalone: false
})
export class DynamicFilterPipe implements PipeTransform {
  transform(items:Item[],searchText:string):Item[]{
    if(!items || !searchText) return items;
    return items.filter(item=>item.name.toLowerCase().includes(searchText.toLowerCase()));
  }
}
