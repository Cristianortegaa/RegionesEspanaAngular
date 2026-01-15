import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Poblacion {
  label: string;
  code: string;
  parent_code: string;
}

@Component({
  selector: 'app-poblaciones',
  imports: [CommonModule, RouterLink],
  templateUrl: './poblaciones.html',
  styleUrl: './poblaciones.css',
})

export class Poblaciones implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  
  poblacionesList = signal<Poblacion[]>([]);
  provinciaCode = signal<string | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.route.params.subscribe(params => {
      const code = params['provinciaCode'];
      this.provinciaCode.set(code);
      if (code) {
        this.loadPoblaciones();
      }
    });
  }

  loadPoblaciones() {
    this.http.get<Poblacion[]>("/data/poblaciones.json").subscribe({
      next: (data: any) => {
        const allPoblaciones = Array.isArray(data) ? data : Object.values(data);
        const filtered = allPoblaciones.filter(p => p.parent_code === this.provinciaCode());
        this.poblacionesList.set(filtered);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Error al cargar las poblaciones');
        this.loading.set(false);
        console.error(err);
      }
    });
  }
}
