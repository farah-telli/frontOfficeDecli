import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pagination-container" *ngIf="totalPages > 1">
      <!-- Page size selector -->
      <div class="page-size-selector">
        <label>Éléments par page:</label>
        <select [(ngModel)]="pageSize" (change)="onPageSizeChange()">
          <option [value]="5">5</option>
          <option [value]="10">10</option>
          <option [value]="20">20</option>
          <option [value]="50">50</option>
        </select>
      </div>

      <!-- Page info -->
      <div class="page-info">
        Page {{ currentPage + 1 }} sur {{ totalPages }}
        ({{ totalElements }} éléments)
      </div>

      <!-- Navigation buttons -->
      <div class="pagination-buttons">
        <button
          class="btn-pagination"
          [disabled]="currentPage === 0"
          (click)="goToPage(0)"
          title="Première page">
          « Premier
        </button>

        <button
          class="btn-pagination"
          [disabled]="currentPage === 0"
          (click)="previousPage()"
          title="Page précédente">
          ‹ Précédent
        </button>

        <!-- Page numbers -->
        <div class="page-numbers">
          <button
            *ngFor="let page of getVisiblePages()"
            class="btn-pagination page-number"
            [class.active]="page === currentPage"
            (click)="goToPage(page)"
            [disabled]="page === '...'"
            [title]="getPageTitle(page)">
            {{ formatPageLabel(page) }}
          </button>
        </div>

        <button
          class="btn-pagination"
          [disabled]="currentPage === totalPages - 1"
          (click)="nextPage()"
          title="Page suivante">
          Suivant ›
        </button>

        <button
          class="btn-pagination"
          [disabled]="currentPage === totalPages - 1"
          (click)="goToPage(totalPages - 1)"
          title="Dernière page">
          Dernier »
        </button>
      </div>
    </div>
  `,
  styles: [`
    .pagination-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 20px 0;
      padding: 15px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      flex-wrap: wrap;
      gap: 15px;
    }

    .page-size-selector {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .page-size-selector label {
      font-size: 14px;
      font-weight: 500;
      color: #374151;
    }

    .page-size-selector select {
      padding: 6px 10px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 14px;
      background: white;
      cursor: pointer;
    }

    .page-info {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
    }

    .pagination-buttons {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .btn-pagination {
      padding: 8px 12px;
      border: 1px solid #d1d5db;
      background: white;
      color: #374151;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s ease;
      min-width: 80px;
    }

    .btn-pagination:hover:not(:disabled) {
      background: #f3f4f6;
      border-color: #9ca3af;
    }

    .btn-pagination:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .page-numbers {
      display: flex;
      gap: 2px;
      margin: 0 10px;
    }

    .page-number {
      min-width: 40px;
      padding: 8px 10px;
    }

    .page-number.active {
      background: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }

    @media (max-width: 768px) {
      .pagination-container {
        flex-direction: column;
        align-items: stretch;
      }

      .pagination-buttons {
        justify-content: center;
        flex-wrap: wrap;
      }

      .page-numbers {
        order: -1;
        margin: 0;
        margin-bottom: 10px;
      }
    }
  `]
})
export class PaginationComponent {
  @Input() currentPage = 0;
  @Input() totalPages = 0;
  @Input() totalElements = 0;
  @Input() pageSize = 10;

  @Output() pageChange = new EventEmitter<{page: number, size: number}>();

  getVisiblePages(): (number | string)[] {
    const delta = 2;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];

    // Calculate range of pages to show
    const startPage = Math.max(0, this.currentPage - delta);
    const endPage = Math.min(this.totalPages - 1, this.currentPage + delta);

    for (let i = startPage; i <= endPage; i++) {
      range.push(i);
    }

    // Add first page and dots if needed
    if (startPage > 0) {
      rangeWithDots.push(0);
      if (startPage > 1) {
        rangeWithDots.push('...');
      }
    }

    // Add the range
    rangeWithDots.push(...range);

    // Add dots and last page if needed
    if (endPage < this.totalPages - 1) {
      if (endPage < this.totalPages - 2) {
        rangeWithDots.push('...');
      }
      rangeWithDots.push(this.totalPages - 1);
    }

    return rangeWithDots;
  }

  /**
   * Returns a safe title string for a page item. Dots return empty title.
   */
  getPageTitle(page: number | string): string {
    if (typeof page === 'number') {
      return 'Aller à la page ' + (page + 1);
    }
    return '';
  }

  /**
   * Formats the visible label for a page item: number -> 1-based, dots -> '...'.
   */
  formatPageLabel(page: number | string): string {
    return typeof page === 'number' ? String(page + 1) : '...';
  }

  goToPage(page: number | string): void {
    const pageNum = typeof page === 'string' ? parseInt(page, 10) : page;
    if (pageNum !== this.currentPage && pageNum >= 0 && pageNum < this.totalPages) {
      this.pageChange.emit({page: pageNum, size: this.pageSize});
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.goToPage(this.currentPage + 1);
    }
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.goToPage(this.currentPage - 1);
    }
  }

  onPageSizeChange(): void {
    this.pageChange.emit({page: 0, size: this.pageSize});
  }
}
