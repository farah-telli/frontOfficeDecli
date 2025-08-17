import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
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
    isLoading = false;

    constructor(
        private readonly childService: ChildService,
        private readonly changeDetectorRef: ChangeDetectorRef
    ) {}


    ngOnChanges(changes: SimpleChanges): void {
        if (changes['childId'] && this.childId !== null) {
            this.isLoading = true;
            this.childService.getChildById(this.childId).subscribe(response => {
                this.child = response.data;
                this.isLoading = false;
                this.changeDetectorRef.detectChanges();
            });

        }
    }

    onClose() {
        this.close.emit();
        this.child = null;
        this.childId = null;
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
