import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Child } from '../../models/child';
import { ChildService } from '../../services/child.service';

@Component({
    selector: 'app-child-info',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './child-info.html',
    styleUrls: ['./child-info.css']
})
export class ChildInfoComponent implements OnChanges {
    @Input() childId: number | null = null;
    @Output() close = new EventEmitter<void>();
    child: Child | null = null;

    constructor(private readonly childService: ChildService) {}

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['childId'] && this.childId !== null) {
            console.log('Fetching child data for ID:', this.childId);
            this.childService.getChildById(this.childId).subscribe(response => {
                console.log('Child data fetched successfully:', response.data);
                this.child = response.data;
            });

        }
    }

    onClose() {
        this.close.emit();
    }

    getStatusClass(status: "ACTIVE" | "EXPIREE" | "SUSPENDUE" | "NON_PAYEE"): string {
        switch (status) {
            case 'ACTIVE': return 'status-active';
            case 'EXPIREE': return 'status-expiree';
            case 'SUSPENDUE': return 'status-suspendue';
            case 'NON_PAYEE': return 'status-non-payee';
        }
    }
}
