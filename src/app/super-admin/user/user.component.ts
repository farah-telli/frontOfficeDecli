import { Component, OnInit } from '@angular/core';
import { Role } from '../../models/role.enum';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/UserService';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { User } from '../../models/user';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ]
})
export class UserComponent implements OnInit {
  userForm!: FormGroup;
  roles = Object.values(Role);
  uniqueCobuildSpaces: string[] = [];
  userId?: number; // pour la modification
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [''], 
      phone: [''],
      role: ['', Validators.required],
      coBuildSpaceName: [''],
      active: [true]
    });

    this.loadCobuildSpaces();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.userId = +params['id'];
        this.isEdit = true;
        this.loadUser(this.userId);
      }
    });
  }

  loadCobuildSpaces(): void {
    this.userService.getAllUsers().subscribe(users => {
      this.uniqueCobuildSpaces = Array.from(
        new Set(users.map(u => u.coBuildSpaceName).filter((n): n is string => !!n))
      );
    });
  }

  loadUser(id: number): void {
    this.userService.getUserById(id).subscribe(user => {
      this.userForm.patchValue({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        coBuildSpaceName: user.coBuildSpaceName,
        active: user.active
      });
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) return;

    const formValue = this.userForm.value;
    const requestBody: Partial<User> = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      email: formValue.email,
      phone: formValue.phone,
      role: formValue.role,
      active: formValue.active,
      coBuildSpaceName: formValue.coBuildSpaceName
    };

    if (formValue.password) {
      requestBody.password = formValue.password;
    }

    if (this.isEdit && this.userId) {
      this.userService.updateUser(this.userId, requestBody as User).subscribe({
        next: () => {
          alert('Utilisateur modifié avec succès !');
          this.router.navigate(['/list-users']);
        },
        error: err => {
          console.error('Erreur modification', err);
          alert('Erreur lors de la modification.');
        }
      });
    } else {
      this.userService.addUser(requestBody).subscribe({
        next: () => {
          alert('Utilisateur ajouté avec succès !');
          this.router.navigate(['/list-users']);
        },
        error: err => {
          console.error('Erreur création', err);
          alert('Erreur lors de la création.');
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/list-users']);
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
