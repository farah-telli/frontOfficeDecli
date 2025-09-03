import { Component, OnInit, Inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { API_SERVICE } from '../../services/api';
import { ApiService } from '../../services/api.service';
import { Location } from '../../models/location';
import { GenericFilterRequest } from '../../models/generic-filter-request';
import { PageableRequest } from '../../models/PageableRequest';

@Component({
  selector: 'app-location-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './location-list.html',
  styleUrls: ['./location-list.css']
})
export class LocationListComponent implements OnInit {
  locations: Location[] = [];
  isLoading = true;

  constructor(
    @Inject(API_SERVICE) private readonly apiService: ApiService,
    private readonly  router: Router,
    private readonly cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const filter = new GenericFilterRequest().addFilter('actif', 'eq', ['true']);
    const pageable = new PageableRequest(0, 20);
    this.apiService.getLocations(filter, pageable).subscribe({
      next: response => {
        if (response.success) {
          this.locations = response.data.content;
          this.isLoading = false;
          this.cdr.detectChanges();
        }
        
      },
      error: () => {
        this.isLoading = true;
        this.cdr.detectChanges();
      }
    });
  }

  selectLocation(locationId: number): void {
    this.router.navigate(['/presence-dashboard', locationId]);
  }
}
