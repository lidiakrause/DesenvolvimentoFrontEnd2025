import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { DetalhesUsuarioComponent } from './detalhes-usuario-component/detalhes-usuario-component';
import { EstoqueComponent } from './estoque-component/estoque-component';
import { RelatoriosComponent } from './relatorios-component/relatorios-component';
import { UsuariosComponent } from './usuarios-component/usuarios-component';
import { VendasComponent } from './vendas-component/vendas-component';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'dashboard/usuarios', component: UsuariosComponent },
  { path: 'dashboard/usuarios/detalhe', component: DetalhesUsuarioComponent },
  { path: 'dashboard/relatorios', component: RelatoriosComponent },
  { path: 'dashboard/relatorios/vendas', component: VendasComponent },
  { path: 'dashboard/relatorios/estoque', component: EstoqueComponent },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
