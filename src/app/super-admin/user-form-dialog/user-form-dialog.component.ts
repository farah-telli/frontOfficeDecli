import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user';
import { Role } from '../../models/role.enum';

@Component({
  selector: 'app-user-form-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form-dialog.component.html',
  styleUrls: ['./user-form-dialog.component.css']
})
export class UserFormDialogComponent {
  user: User;
  roles: Role[];
  cobuildSpaces: string[];

  constructor(
    public dialogRef: MatDialogRef<UserFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.user = { ...data.user };
    this.roles = data.roles;
    this.cobuildSpaces = data.cobuildSpaces;
  }

  onSave(): void {
    this.dialogRef.close(this.user); 
  }

  onCancel(): void {
    this.dialogRef.close(); 
  }
}
