import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoBuildSpaceService } from '../../services/CoBuildSpace';
import { CoBuildSpace } from '../../models/CobuildSpace';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-co-build-space-form',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './co-build-space-form.component.html',
  styleUrls: ['./co-build-space-form.component.css']
})
export class CoBuildSpaceFormComponent {
  space: CoBuildSpace = { name: '', address: '', actif: true };
  isEdit = false;

  constructor(
    private service: CoBuildSpaceService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

 ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.isEdit = true;
    this.service.getById(+id).subscribe({
      next: data => {
        console.log('Objet reçu du backend :', data);
        this.space = data;
      },
      error: err => {
        console.error('Erreur récupération CoBuildSpace', err);
      }
    });
  }
}


  onSubmit(): void {
    if (this.isEdit && this.space.spaceId) {
      this.service.update(this.space.spaceId, this.space).subscribe(
        () => {
          alert('CoBuildSpace mis à jour avec succès !');
          this.router.navigate(['/list-cobuildspaces']);
        },
        err => {
          console.error(err);
          alert('Erreur lors de la mise à jour.');
        }
      );
    } else {
      this.service.create(this.space).subscribe(
        () => {
          alert('CoBuildSpace ajouté avec succès !');
          this.router.navigate(['/list-cobuildspaces']);
        },
        err => {
          console.error(err);
          alert('Erreur lors de l\'ajout.');
        }
      );
    }
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
