import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteEntryPresence, SiteExitPresence } from '../../models/presence';
import { DatePipe } from '@angular/common';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll';

@Component({
  selector: 'app-presence-table',
  standalone: true,
  templateUrl: './presence-table.html',
  imports: [CommonModule, DatePipe, InfiniteScrollDirective],
  providers: [DatePipe]
})
export class PresenceTableComponent {
  @Input() data: (SiteEntryPresence | SiteExitPresence)[] = [];
  @Input() headers: string[] = [];
  @Input() view: 'entry' | 'exit' = 'entry';
  @Input() isLoading = false;
  @Output() loadMore = new EventEmitter<void>();

  /**
   * Emits an event to the parent component to load more data when the user scrolls.
   */
  onScroll(): void {
    this.loadMore.emit();
  }

  /**
   * Type-safe getter for entry data.
   * This casts the generic 'data' array to the specific type for the entry view.
   */
  get entryData(): SiteEntryPresence[] {
    return this.data as SiteEntryPresence[];
  }

  /**
   * Type-safe getter for exit data.
   * This casts the generic 'data' array to the specific type for the exit view.
   */
  get exitData(): SiteExitPresence[] {
    return this.data as SiteExitPresence[];
  }

  /**
   * Returns the appropriate CSS class for a given presence status.
   * @param status - The presence status.
   * @returns A string with the CSS class name.
   */
  getStatusClass(status: 'PRESENT' | 'ABSENT' | 'PENDING'): string {
    switch (status) {
      case 'PRESENT': return 'status-present';
      case 'ABSENT': return 'status-absent';
      case 'PENDING': return 'status-pending';
    }
  }
}
