import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'cardapio', loadComponent: () => import('./pages/cardapio/cardapio.component').then(m => m.CardapioComponent) },
  { path: 'contato', loadComponent: () => import('./pages/contato/contato.component').then(m => m.ContatoComponent) },
  { path: 'carrinho', loadComponent: () => import('./pages/carrinho/carrinho.component').then(m => m.CarrinhoComponent) },
  { path: '**', redirectTo: '' }
];
