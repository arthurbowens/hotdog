import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Produto } from '../../models/produto.model';
import { CarrinhoService } from '../../services/carrinho.service';

@Component({
  selector: 'app-produto-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produto-card.component.html',
  styleUrl: './produto-card.component.scss'
})
export class ProdutoCardComponent {
  @Input() produto!: Produto;
  adicionando = false;

  constructor(private carrinhoService: CarrinhoService) { }

  adicionarAoCarrinho(): void {
    this.adicionando = true;
    this.carrinhoService.adicionarProduto(this.produto);
    
    // Simular delay para feedback visual
    setTimeout(() => {
      this.adicionando = false;
    }, 500);
  }
}
