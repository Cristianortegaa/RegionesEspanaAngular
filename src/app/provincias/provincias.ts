import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Provincia {
  label: string;
  code: string;
  parent_code: string;
}

@Component({
  selector: 'app-provincias',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './provincias.html', 
  styleUrl: './provincias.css', 
})
export class Provincias implements OnInit { 
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  
  provinciasList = signal<Provincia[]>([]); 
  ccaaCode = signal<string | null>(null);   
  loading = signal(true);                   
  error = signal<string | null>(null);      

  ngOnInit() {
    this.route.params.subscribe(params => {
      const code = params['ccaaCode']; 
      this.ccaaCode.set(code);
      
      if (code) {
        this.loadProvincias();
      }
    });
  }

  loadProvincias() {
    this.http.get<any>("/data/provincias.json").subscribe({
      next: (data) => {
        const allProvincias = Array.isArray(data) ? data : Object.values(data);
        
        const filtered = allProvincias.filter((p: any) => p.parent_code === this.ccaaCode());
        
        this.provinciasList.set(filtered);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Error al cargar las provincias');
        this.loading.set(false);
        console.error(err);
      }
    });
  }
}