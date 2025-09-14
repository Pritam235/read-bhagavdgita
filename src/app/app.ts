import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer'; // ✅ Import Footer

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Footer], // ✅ Add here
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private router: Router) {}

  onChapterSelect(event: Event) {
    const route = (event.target as HTMLSelectElement).value;
    if (route) {
      this.router.navigateByUrl(route);
    }
  }
}
