import { Routes } from '@angular/router';
import { HomeComponent } from './sections/home/home.component';
import { VisualsComponent } from './sections/visuals/visuals.component';
import { AboutComponent } from './sections/about/about.component';
import { MamaHoaComponent } from './case-studies/mama-hoa/mama-hoa.component';
import { ProjectsComponent } from './sections/projects/projects.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'projects/mamahoa', component: MamaHoaComponent },
  { path: 'visuals', component: VisualsComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: ''}
];
