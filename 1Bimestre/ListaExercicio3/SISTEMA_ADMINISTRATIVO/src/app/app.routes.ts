import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { UsuariosComponent } from './usuarios-component/usuarios-component';
import { DetalheUsuarioComponent } from './detalhe-usuario-component/detalhe-usuario-component';
import { RelatoriosComponent } from './relatorios-component/relatorios-component';
import { VendasComponent } from './vendas-component/vendas-component';
import { EstoqueComponent } from './estoque-component/estoque-component';


export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'detalheUsuario', component: DetalheUsuarioComponent },
  { path: 'relatorios', component: RelatoriosComponent },
  { path: 'vendas', component: VendasComponent },
  { path: 'estoque', component: EstoqueComponent },


  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];