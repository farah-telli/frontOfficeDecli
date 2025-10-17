import { Component, OnInit } from '@angular/core';
import { News, NewsService } from '../../services/NewsService';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NewsFormComponent } from "../news-form/news-form.component";

@Component({
  selector: 'app-news',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})

export class NewsComponent implements OnInit {
 newsList: News[] = [];
  filteredNews: News[] = [];

  selectedType: string = '';
  searchTerm: string = '';

  uniqueTypes: string[] = [];

  currentPage: number = 1;
  pageSize: number = 5;
  totalPages: number = 1;

  constructor(private newsService: NewsService, private router: Router) { }

  ngOnInit(): void {
    this.loadNews();
  }

loadNews() {
  this.newsService.getAllNews().subscribe({
    next: (data) => {
      console.log('News reçues:', data);
      this.newsList = data;

      this.uniqueTypes = [...new Set(this.newsList.map(n => n.type))];

      this.applyFilters();
    },
    error: (err) => {
      console.error('Erreur', err);
    }
  });
}


  applyFilters() {
    let temp = this.newsList;
    if (this.selectedType) {
      temp = temp.filter(n => n.type === this.selectedType);
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      temp = temp.filter(n =>
        n.title.toLowerCase().includes(term) || 
        n.content.toLowerCase().includes(term)
      );
    }

    this.totalPages = Math.ceil(temp.length / this.pageSize);
    const start = (this.currentPage - 1) * this.pageSize;
    this.filteredNews = temp.slice(start, start + this.pageSize);
  }

  filterNews() {
    this.currentPage = 1;
    this.applyFilters();
  }

  changePage(page: number) {
    this.currentPage = page;
    this.applyFilters();
  }

  editNews(news: News) {
    this.router.navigate(['/edit-news', news.id]);
  }

  deleteNews(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cette news ?')) {
      this.newsService.deleteNews(id).subscribe(() => {
        this.loadNews(); 
      });
    }
  }

  goToAddNews() {
    this.router.navigate(['/add-news']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}