import { Directive, HostBinding, HostListener, input, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appColorHoverDirective]',
  standalone: false
})
export class ColorHoverDirective implements OnChanges{

  @Input()  defaultColor:string='transparent';
  @Input() hoverColor:string='#ffeaa7';

  @HostBinding('style.backgroundColor') backgroundColor!:string;
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    this.backgroundColor=this.defaultColor;
  }

  @HostListener('mouseenter') onMouseEnter(){
    this.backgroundColor=this.hoverColor;
  }

  @HostListener('mouseleave') onMouseLeave(){
    this.backgroundColor=this.defaultColor;
  }




}



/*


import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHoverColor]'
})
export class HoverColorDirective {
  @Input() defaultColor: string = 'transparent';
  @Input() hoverColor: string = '#ffeaa7';

  constructor(private el: ElementRef) {
    this.setColor(this.defaultColor);
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.setColor(this.hoverColor);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setColor(this.defaultColor);
  }

  private setColor(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}

*/
