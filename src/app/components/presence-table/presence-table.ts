import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Inject } from '@angular/core';
import { API_SERVICE } from '../../services/api';
import { CommonModule } from '@angular/common';
import { SiteEntryPresence, SiteExitPresence } from '../../models/presence';
import { DatePipe } from '@angular/common';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll';

@Component({
  selector: 'app-presence-table',
  standalone: true,
  templateUrl: './presence-table.html',
  imports: [CommonModule, DatePipe, InfiniteScrollDirective, FormsModule],
  providers: [DatePipe]
})
export class PresenceTableComponent {
  
  editingField: { row: number, field: string } | null = null;
  editValue: string = '';

  @Input() data: (SiteEntryPresence | SiteExitPresence)[] = [];
  @Input() headers: string[] = [];
  @Input() view: 'entry' | 'exit' = 'entry';
  @Input() isLoading = false;
  @Output() loadMore = new EventEmitter<void>();

  constructor(@Inject(API_SERVICE) private apiService: any) { }

  startEdit(row: number, field: string, value: string) {
    this.editingField = { row, field };
    this.editValue = value || '';
  }

saveEdit(item: any, field: string) {
  let update$: import('rxjs').Observable<any>;
  if (this.view === 'entry') {
    // If editing a nested field in presence, update presence object
    if (field in item.presence) {
      update$ = this.apiService.updateEntryPresence(item.id, { presence: { ...item.presence, [field]: this.editValue } });
    } else {
      update$ = this.apiService.updateEntryPresence(item.id, { [field]: this.editValue });
    }
  } else {
    if (field in item.presence) {
      update$ = this.apiService.updateExitPresence(item.id, { presence: { ...item.presence, [field]: this.editValue } });
    } else {
      update$ = this.apiService.updateExitPresence(item.id, { [field]: this.editValue });
    }
  }

  update$.subscribe({
    next: (updated: any) => {
      if (field in item.presence) {
        item.presence[field] = this.editValue;
      } else {
        item[field] = this.editValue;
      }
      this.editingField = null;
      this.editValue = '';
    },
    error: (err: any) => {
      alert('Failed to update ' + field + ': ' + (err?.message || err));
    }
  });
}

  cancelEdit() {
    this.editingField = null;
    this.editValue = '';
  }

  onScroll(): void {
    this.loadMore.emit();
  }

  get entryData(): SiteEntryPresence[] {
    return this.data as SiteEntryPresence[];
  }

  get exitData(): SiteExitPresence[] {
    return this.data as SiteExitPresence[];
  }

  getStatusClass(status: 'PRESENT' | 'ABSENT' | 'PENDING'): string {
    switch (status) {
      case 'PRESENT': return 'status-present';
      case 'ABSENT': return 'status-absent';
      case 'PENDING': return 'status-pending';
    }
  }

  togglePresence(item: SiteEntryPresence) {
    if (item.presence.status === 'PENDING') {
      return;
    }
    const newStatus = item.presence.status === 'PRESENT' ? 'absent' : 'present';
    this.apiService.updatePresenceStatus(item.presence.id, newStatus).subscribe({
      next: (response: any) => {
        if (response && response.success) {
          item.presence.status = newStatus.toUpperCase();
        }
      },
      error: (err: any) => {
        alert('Failed to update status: ' + (err?.message || err));
      }
    });
  }

  togglePickupSignature(item: any) {
    this.apiService.partialUpdateExitPresence(item.id, { pickupSignatureObtained: !item.pickupSignatureObtained }).subscribe({
      next: () => {
        item.pickupSignatureObtained = !item.pickupSignatureObtained;
      },
      error: (err: any) => {
        alert('Failed to update pickup signature: ' + err);
      }
    });
  }

  /**
   * Converts a time string (e.g., '09:00:00') to a Date object for use with Angular's date pipe.
   */
  parseTimeToDate(time: string): Date | null {
    if (!time) return null;
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, seconds || 0, 0);
    return date;
  }
}