import { UserFormDialogComponent } from './../user-form-dialog/user-form-dialog.component';
import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { Role } from '../../models/role.enum';
import { UserService } from '../../services/UserService';
import { Router, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    RouterLink
  ],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {

  users: User[] = [];
  allFilteredUsers: User[] = [];
  filteredUsers: User[] = [];

  uniqueRoles: Role[] = [];
  uniqueCobuildSpaces: string[] = [];

  selectedRole: Role | '' = '';
  selectedCobuild: string = '';
  selectedActive: string = '';
  searchTerm: string = '';

  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 1;

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe(data => {
      this.users = data;

      this.uniqueRoles = Array.from(new Set(this.users.map(u => u.role)));
      this.uniqueCobuildSpaces = Array.from(
        new Set(
          this.users
            .map(u => u.coBuildSpaceName)
            .filter((n): n is string => !!n)
        )
      );

      this.filterUsers();
    });
  }

  filterUsers(): void {
    this.allFilteredUsers = this.users.filter(u => {
      const matchRole = this.selectedRole ? u.role === this.selectedRole : true;
      const matchCobuild = this.selectedCobuild ? u.coBuildSpaceName === this.selectedCobuild : true;
      const matchActive = this.selectedActive ? String(u.active) === this.selectedActive : true;
      const matchSearch = this.searchTerm
        ? (u.firstName + ' ' + u.lastName).toLowerCase().includes(this.searchTerm.toLowerCase())
        : true;
      return matchRole && matchCobuild && matchActive && matchSearch;
    });

    this.currentPage = 1;
    this.updatePagination();
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.allFilteredUsers.length / this.itemsPerPage);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = this.currentPage * this.itemsPerPage;
    this.filteredUsers = this.allFilteredUsers.slice(start, end);
  }

  goToAddUser(): void {
    this.router.navigate(['/add-user']);
  }

  editUser(user: User): void {
  const dialogRef = this.dialog.open(UserFormDialogComponent, {
    width: '400px',
    data: {
      user,
      roles: this.uniqueRoles,
      cobuildSpaces: this.uniqueCobuildSpaces
    }
  });

  dialogRef.afterClosed().subscribe((result: any) => {
    if (result) {
      this.userService.updateUser(user.id!, result).subscribe({
        next: () => {
          alert('Utilisateur modifié avec succès !');
          this.router.navigate(['/list-users']); 
        },
        error: (err) => {
          console.error('Erreur modification', err);
          alert('Erreur lors de la modification.');
        }
      });
    }
  });
}


  deleteUser(userId: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          alert('Utilisateur supprimé !');
          this.loadUsers();
        },
        error: (err) => {
          console.error('Erreur suppression', err);
          alert('Erreur lors de la suppression.');
        }
      });
    }
  }

  logout(): void {
    alert('Déconnecté !');
    this.router.navigate(['/login']);
  }
}
