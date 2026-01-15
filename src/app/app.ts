import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Comunidad {
  label: string;
  code: string;
  parent_code?: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {
  protected readonly title = signal('comunidades');
  
  private http = inject(HttpClient);

  comunidades = signal<Comunidad[] | null>(null);

  ngOnInit() {
    this.http.get<Comunidad[]>("/data/ccaa.json")
      .subscribe({
        next: (result) => {
          this.comunidades.set(result);
        },
        error: (err) => {
          console.error('Error al cargar las comunidades:', err);
        }
      });
  }
}
