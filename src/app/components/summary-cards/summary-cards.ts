import { Component, Input, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { SiteEntryPresence } from '../../models/presence';
import { CommonModule } from '@angular/common';
// import { TIME_LIMIT } from './summary-cards-constant';

interface ModuleSummary {
  module: string;
  count: number;
}

@Component({
  selector: 'app-summary-cards',
  standalone: true,
  templateUrl: './summary-cards.html',
  imports: [CommonModule]
})
export class SummaryCardsComponent implements OnChanges {

  @Input() data: SiteEntryPresence[] = [];

  @Output() moduleSelected = new EventEmitter<string>();

  summaries: ModuleSummary[] = [];

  /**
   * Lifecycle hook called when the input data is changed.
   * Recalculates the summaries if the input data has changed.
   * @param changes - The changes to the input properties.
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.calculateSummaries();
    }
  }

  /**
   * Calculates a summary of the attendance data by module.
   *
   * Loops over the input data and creates a Map of module names to the number of pupils
   * that have marked themselves as present for that module. Then converts the Map to an
   * array of objects, with each object having a `module` and `count` property, and assigns
   * that to the `summaries` property.
   */
  private calculateSummaries(): void {
    if (!this.data || this.data.length === 0) {
      this.summaries = [];
      return;
    }

    const attendanceMap = new Map<string, number>();

    for (const item of this.data) {
      const presence = item?.presence;
      const session = presence?.moduleSession;
      const sessionDate = session?.date;
      const sessionStart = session?.startTime;
      if (!sessionDate || !sessionStart) {
        continue;
      }
      const sessionDateTime = new Date(sessionDate + 'T' + sessionStart);
      // if (sessionDateTime > now && sessionDateTime <= TIME_LIMIT) {
      const moduleName = session?.moduleName || 'Unknown';
      const currentCount = attendanceMap.get(moduleName) || 0;
      attendanceMap.set(moduleName, currentCount + 1);
      // }
    }

    this.summaries = Array.from(attendanceMap.entries()).map(([module, count]) => ({
      module,
      count
    }));
  }

  onCardClick(module: string) {
    this.moduleSelected.emit(module);
  }

  onCardKeyDown(module: string) {
    this.moduleSelected.emit(module);
  }
}
