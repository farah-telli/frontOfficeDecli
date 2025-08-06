import { Component, Input, Output, EventEmitter, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { API_SERVICE } from '../../services/api';
import { CommonModule, DatePipe } from '@angular/common';
import { SiteEntryPresence, SiteExitPresence } from '../../models/presence';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll';
import { ChildInfoComponent } from '../child-info/child-info';

@Component({
  selector: 'app-presence-table',
  standalone: true,
  templateUrl: './presence-table.html',
  imports: [CommonModule, DatePipe, InfiniteScrollDirective, FormsModule, ChildInfoComponent],
  providers: [DatePipe]
})
export class PresenceTableComponent {

  isModalVisible = false;
  editingItem: any = null;
  editingField: string | null = null;
  editValue: string = '';
  originalEditValue: string = '';
  selectedChild: number | null = null;
  isChildInfoVisible = false;

  @Input() data: (SiteEntryPresence | SiteExitPresence)[] = [];
  @Input() headers: string[] = [];
  @Input() view: 'entry' | 'exit' = 'entry';
  @Input() isLoading = false;
  @Input() isLoadingMore = false;
  @Output() loadMore = new EventEmitter<void>();

  constructor(@Inject(API_SERVICE) private readonly apiService: any) { }

  openEditModal(item: any, field: string, value: string) {
    this.editingItem = item;
    this.editingField = field;
    this.editValue = value;
    this.originalEditValue = value;
    this.isModalVisible = true;
  }

  closeEditModal() {
    this.isModalVisible = false;
    this.editingItem = null;
    this.editingField = null;
    this.editValue = '';
    this.originalEditValue = '';
  }

  saveEdit() {
    if (!this.editingItem || !this.editingField) {
      return;
    }

    const item = this.editingItem;
    const field = this.editingField;
    const newValue = this.editValue;
    const originalValue = this.originalEditValue;

    // Optimistic UI Update
    if (field in item.presence) {
      item.presence[field] = newValue;
    } else {
      item[field] = newValue;
    }

    this.closeEditModal();

    let update$: import('rxjs').Observable<any>;
    if (this.view === 'entry') {
      if (field in item.presence) {
        update$ = this.apiService.updateEntryPresence(item.id, { presence: { ...item.presence, [field]: newValue } });
      } else {
        // Update entry presence without presence field
        update$ = this.apiService.updateEntryPresence(item.id, { [field]: newValue });
      }
    } else {
      if (field in item.presence) {
        update$ = this.apiService.updateExitPresence(item.id, { presence: { ...item.presence, [field]: newValue } });
      } else {
        // Update exit presence without presence field
        update$ = this.apiService.updateExitPresence(item.id, { [field]: newValue });
      }
    }

    update$.subscribe({
      error: (err: any) => {
        // Revert on failure
        if (field in item.presence) {
          item.presence[field] = originalValue;
        } else {
          item[field] = originalValue;
        }
        alert('Failed to update ' + field + ': ' + (err?.message || err));
      }
    });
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

    const originalStatus = item.presence.status;
    const newStatus = originalStatus === 'PRESENT' ? 'ABSENT' : 'PRESENT';

    // Optimistic UI update
    item.presence.status = newStatus;

    this.apiService.updatePresenceStatus(item.presence.id, newStatus.toLowerCase()).subscribe({
      next: (response: any) => {
        if (!response?.success) {
          // Revert on failure
          item.presence.status = originalStatus;
          alert('Failed to update status: ' + (response?.message || 'Unknown error'));
        }
        // On success, do nothing as UI is already updated
      },
      error: (err: any) => {
        // Revert on error
        item.presence.status = originalStatus;
        alert('Failed to update status: ' + (err?.message || err));
      }
    });
  }

  togglePickupSignature(item: any) {
    const originalValue = item.pickupSignatureObtained;
    item.pickupSignatureObtained = !originalValue;

    this.apiService.partialUpdateExitPresence(item.id, { pickupSignatureObtained: item.pickupSignatureObtained }).subscribe({
      next: (response: any) => {
        if (!response?.success) {
          item.pickupSignatureObtained = originalValue;
          alert('Failed to update pickup signature: ' + (response?.message || 'Unknown error'));
        }
      },
      error: (err: any) => {
        item.pickupSignatureObtained = originalValue;
        alert('Failed to update pickup signature: ' + (err?.message || err));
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

  showChildInfo(item: SiteEntryPresence) {
    this.selectedChild = item.presence.childId;
    this.isChildInfoVisible = true;
  }

  closeChildInfo() {
    this.isChildInfoVisible = false;
    this.selectedChild = null;
  }
}
