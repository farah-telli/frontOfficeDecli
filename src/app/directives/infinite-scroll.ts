import { Directive, EventEmitter, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]',
  standalone: true
})
export class InfiniteScrollDirective {
  @Output() scrolledToEnd = new EventEmitter<void>();

  constructor() {}

  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event) {
    const threshold = 100;
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - threshold) {
      this.scrolledToEnd.emit();
    }
  }
}
