import { Routes } from '@angular/router';
import { DetalheProdutoComponent } from './detalhe-produto-component/detalhe-produto-component';
import { ProdutosComponent } from './produtos-component/produtos-component';

export const routes: Routes = [
  { path: 'detalhe', component: DetalheProdutoComponent },
  { path: 'produto', component: ProdutosComponent },
  { path: '', redirectTo: 'produto', pathMatch: 'full' },
];