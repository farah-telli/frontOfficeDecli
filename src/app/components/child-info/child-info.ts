import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Child } from '../../models/child';

@Component({
    selector: 'app-child-info',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './child-info.html',
    styleUrls: ['./child-info.css']
})
export class ChildInfoComponent {
    @Input() childId: number | null = null;
    @Output() close = new EventEmitter<void>();
    child!: Child;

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
