import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { News, NewsService } from '../../services/NewsService';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-news-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './news-form.component.html',
  styleUrls: ['./news-form.component.css']
})
export class NewsFormComponent implements OnChanges {
  @Input() news?: News; 
  @Output() formSaved = new EventEmitter<void>(); 

  currentNews: News = { title: '', content: '', type: 'info', imageUrl: '' };
  imageFile?: File;
  imagePreview?: string | ArrayBuffer | null;

  constructor(private newsService: NewsService, private router: Router) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (this.news) {
      this.currentNews = { ...this.news };
      this.imagePreview = this.news.imageUrl ? '/img/' + this.news.imageUrl : undefined;
      this.imageFile = undefined;
    }
  }
onFileSelected(event: any) {
  const file: File = event.target.files[0];
  if (file) {
    this.imageFile = file;
    const reader = new FileReader();
    reader.onload = e => this.imagePreview = reader.result;
    reader.readAsDataURL(file);

    this.currentNews.imageUrl = file.name;
  }
}



  saveNews(): void {
    const formData = new FormData();
    formData.append('title', this.currentNews.title);
    formData.append('content', this.currentNews.content);
    formData.append('type', this.currentNews.type);
    if (this.imageFile) {
      formData.append('image', this.imageFile, this.imageFile.name);
    }

    const request$ = this.currentNews.id
      ? this.newsService.updateNews(this.currentNews.id, formData)
      : this.newsService.createNews(formData);

    request$.subscribe({
      next: () => {
        alert(`News ${this.currentNews.id ? 'mise à jour' : 'créée'} avec succès !`);
        this.router.navigate(['/news']);
        this.resetForm();
        this.formSaved.emit();
      },
      error: (err) => {
        console.error('Erreur lors de l\'enregistrement', err);
        alert('Erreur lors de l\'enregistrement de la news.');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/news']);
    this.resetForm();
    this.formSaved.emit();
  }

  private resetForm(): void {
    this.currentNews = { title: '', content: '', type: 'info', imageUrl: '' };
    this.imageFile = undefined;
    this.imagePreview = undefined;
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
