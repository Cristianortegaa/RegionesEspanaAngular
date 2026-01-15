import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Comunidad {
  label: string;
  code: string;
  parent_code?: string;
}

@Component({
  selector: 'app-ccaa',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ccaa.html',
  styleUrl: './ccaa.css',
})

export class Ccaa implements OnInit {
  private http = inject(HttpClient);
  
  ccaaList = signal<Comunidad[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.http.get<Comunidad[]>("/data/ccaa.json").subscribe({
      next: (data: any) => {
        const comunidades = Array.isArray(data) ? data : Object.values(data);
        this.ccaaList.set(comunidades);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Error al cargar las comunidades autónomas');
        this.loading.set(false);
        console.error(err);
      }
    });
  }
}
