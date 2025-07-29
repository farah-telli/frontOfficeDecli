import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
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

  constructor(private apiService: ApiService) { }

  startEdit(row: number, field: string, value: string) {
    this.editingField = { row, field };
    this.editValue = value || '';
  }

  saveEdit(item: any, field: string) {
    item[field] = this.editValue;
    // TODO: Add API call to persist change
    this.editingField = null;
    this.editValue = '';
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
    const newStatus = item.presence.status === 'PRESENT' ? 'ABSENT' : 'PRESENT';
    this.apiService.updatePresenceStatus(item.presence.id, newStatus).subscribe({
      next: () => {
        item.presence.status = newStatus;
      },
      error: err => {
        alert('Failed to update status');
      }
    });
  }

  togglePickupSignature(item: any) {
    item.pickupSignatureObtained = !item.pickupSignatureObtained;
    // TODO: Add API call to persist change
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