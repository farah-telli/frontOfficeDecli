import { Directive, EventEmitter, HostListener, Output, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Directive({
  selector: '[appInfiniteScroll]',
  standalone: true
})
export class InfiniteScrollDirective implements OnDestroy {
  @Output() scrolledToEnd = new EventEmitter<void>();
  private readonly scrollSubject = new Subject<void>();

  constructor() {
    this.scrollSubject.pipe(
      debounceTime(300) // Adjust debounce time as needed
    ).subscribe(() => {
      this.scrolledToEnd.emit();
    });
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event) {
    const threshold = 100;
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - threshold) {
      console.log('[Infinite Scroll] scrolled to end');
      this.scrollSubject.next();
    }
  }

  ngOnDestroy() {
    this.scrollSubject.complete();
  }
}
