import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, HttpClientModule]
})
export class App {
  protected readonly title = signal('presence-management-dashboard');

  testButton(): void {
    console.log('Test button clicked!');
    // Add any additional logic you want to test here
  }
}
