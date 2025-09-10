import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ItemCarrinho, Produto } from '../models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  private carrinhoSubject = new BehaviorSubject<ItemCarrinho[]>([]);
  public carrinho$ = this.carrinhoSubject.asObservable();

  constructor() { }

  adicionarProduto(produto: Produto): void {
    const carrinhoAtual = this.carrinhoSubject.value;
    const itemExistente = carrinhoAtual.find(item => item.produto.id === produto.id);

    if (itemExistente) {
      itemExistente.quantidade += 1;
    } else {
      carrinhoAtual.push({ produto, quantidade: 1 });
    }

    this.carrinhoSubject.next([...carrinhoAtual]);
  }

  removerProduto(produtoId: number): void {
    const carrinhoAtual = this.carrinhoSubject.value;
    const carrinhoAtualizado = carrinhoAtual.filter(item => item.produto.id !== produtoId);
    this.carrinhoSubject.next(carrinhoAtualizado);
  }

  atualizarQuantidade(produtoId: number, quantidade: number): void {
    if (quantidade <= 0) {
      this.removerProduto(produtoId);
      return;
    }

    const carrinhoAtual = this.carrinhoSubject.value;
    const item = carrinhoAtual.find(item => item.produto.id === produtoId);
    
    if (item) {
      item.quantidade = quantidade;
      this.carrinhoSubject.next([...carrinhoAtual]);
    }
  }

  limparCarrinho(): void {
    this.carrinhoSubject.next([]);
  }

  getTotal(): number {
    return this.carrinhoSubject.value.reduce((total, item) => {
      return total + (item.produto.preco * item.quantidade);
    }, 0);
  }

  getQuantidadeTotal(): number {
    return this.carrinhoSubject.value.reduce((total, item) => total + item.quantidade, 0);
  }
}
