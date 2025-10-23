import { Routes } from '@angular/router';
import { GaleriaComponent } from './galeria-component/galeria-component';
import { DetalheImagemComponent } from './detalhe-imagem-component/detalhe-imagem-component';

export const routes: Routes = [
  { path: '', component: GaleriaComponent },
  { path: 'detalhe', component: DetalheImagemComponent },
];
