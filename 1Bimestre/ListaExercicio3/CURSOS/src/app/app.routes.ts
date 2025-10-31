import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { CursosComponent } from './cursos-component/cursos-component';
import { DetalheCursoComponent } from './detalhe-curso-component/detalhe-curso-component';
import { ProfessoresComponent } from './professores-component/professores-component';
import { DetalheProfessorComponent } from './detalhe-professor-component/detalhe-professor-component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path:'cursos', component: CursosComponent },
  { path: 'detalheCurso', component: DetalheCursoComponent },
  { path: 'professores', component: ProfessoresComponent },
  { path: 'detalheProfessor', component: DetalheProfessorComponent },

  { path: '', redirectTo: 'home', pathMatch: 'full' }
]