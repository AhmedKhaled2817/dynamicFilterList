import { Directive, HostBinding, HostListener, input, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appColorHoverDirective]',
  standalone: false
})
export class ColorHoverDirective implements OnChanges{

  @Input()  defaultColor:string='transparent';
  @Input() hoverColor:string='#ffeaa7';
  @Input() isActive:boolean=false;
  @HostBinding('style.backgroundColor') backgroundColor!:string;

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    this.backgroundColor=this.isActive? this.hoverColor: this.defaultColor
  }

  @HostListener('mouseenter') onMouseEnter(){
    this.backgroundColor=this.hoverColor;
  }

  @HostListener('mouseleave') onMouseLeave(){
    if(!this.isActive) this.backgroundColor=this.defaultColor;
  }

}

