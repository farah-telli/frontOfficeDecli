import { Directive, ElementRef, EventEmitter, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]'
})
export class InfiniteScrollDirective {
  @Output() scrolledToEnd = new EventEmitter<void>();

  constructor(private readonly el: ElementRef) {}

  @HostListener('scroll', ['$event'])
  onScroll(event: Event) {
    const element = event.target as HTMLElement;
    const threshold = 100;
    if (element.scrollHeight - element.scrollTop - element.clientHeight < threshold) {
      this.scrolledToEnd.emit();
    }
  }
}