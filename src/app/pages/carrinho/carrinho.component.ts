import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarrinhoService } from '../../services/carrinho.service';
import { ItemCarrinho } from '../../models/produto.model';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrinho.component.html',
  styleUrl: './carrinho.component.scss'
})
export class CarrinhoComponent implements OnInit {
  itens$: Observable<ItemCarrinho[]>;
  total$: Observable<number>;
  quantidadeTotal$: Observable<number>;
  telefone = '5548988281035'; // Número do WhatsApp

  constructor(private carrinhoService: CarrinhoService) {
    this.itens$ = this.carrinhoService.carrinho$;
    this.total$ = this.carrinhoService.carrinho$.pipe(
      map(items => items.reduce((total, item) => total + (item.produto.preco * item.quantidade), 0))
    );
    this.quantidadeTotal$ = this.carrinhoService.carrinho$.pipe(
      map(items => items.reduce((total, item) => total + item.quantidade, 0))
    );
  }

  ngOnInit(): void {
  }

  atualizarQuantidade(produtoId: number, quantidade: number): void {
    this.carrinhoService.atualizarQuantidade(produtoId, quantidade);
  }

  removerItem(produtoId: number): void {
    this.carrinhoService.removerProduto(produtoId);
  }

  limparCarrinho(): void {
    this.carrinhoService.limparCarrinho();
  }

  finalizarPedido(): void {
    this.carrinhoService.carrinho$.pipe(take(1)).subscribe(itens => {
      if (itens.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
      }

      const mensagem = this.gerarMensagemPedido(itens);
      const url = `https://wa.me/${this.telefone}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, '_blank');
    });
  }

  private gerarMensagemPedido(itens: ItemCarrinho[]): string {
    let mensagem = '🍔 *PEDIDO DE HOTDOG* 🍔\n\n';
    mensagem += 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
    
    itens.forEach(item => {
      mensagem += `• ${item.produto.nome}\n`;
      mensagem += `  Quantidade: ${item.quantidade}\n`;
      mensagem += `  Preço unitário: R$ ${item.produto.preco.toFixed(2).replace('.', ',')}\n`;
      mensagem += `  Subtotal: R$ ${(item.produto.preco * item.quantidade).toFixed(2).replace('.', ',')}\n\n`;
    });

    const total = itens.reduce((total, item) => total + (item.produto.preco * item.quantidade), 0);
    mensagem += `*TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
    mensagem += 'Por favor, confirme o pedido e me informe o endereço de entrega. Obrigado! 😊';

    return mensagem;
  }
}
