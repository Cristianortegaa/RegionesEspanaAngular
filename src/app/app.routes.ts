import { Routes } from '@angular/router';
import { Ccaa } from './ccaa/ccaa';
import { Provincias } from './provincias/provincias';
import { Poblaciones } from './poblaciones/poblaciones';

export const routes: Routes = [
  { path: '', redirectTo: '/ccaa', pathMatch: 'full' },
  { path: 'ccaa', component: Ccaa },
  { path: 'provincias/:ccaaCode', component: Provincias },
  { path: 'poblaciones/:provinciaCode', component: Poblaciones }
];
