import { Component, OnInit } from '@angular/core';
import { Item } from '../../models/item';
import { tick } from '@angular/core/testing';
import { DynamicListService } from './dynamic-list-service';

@Component({
  selector: 'app-dynamic-list',
  standalone: false,
  templateUrl: './dynamic-list.html',
  styleUrl: './dynamic-list.scss'
})
export class DynamicList implements OnInit {

  items:Item[];
  searchText:string='';

  constructor(private dynamicListService:DynamicListService){
    this.items=[];
  }

  ngOnInit(): void {
    this.dynamicListService.getAllItems().subscribe({
      next:(data)=>{
        this.items=data
      },
      error: (err)=>{
        console.log('Error Fetching Items',err);
      }
    })
  }

}
