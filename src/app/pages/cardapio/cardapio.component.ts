import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../../services/produto.service';
import { Produto } from '../../models/produto.model';
import { ProdutoCardComponent } from '../../components/produto-card/produto-card.component';

@Component({
  selector: 'app-cardapio',
  standalone: true,
  imports: [CommonModule, ProdutoCardComponent],
  templateUrl: './cardapio.component.html',
  styleUrl: './cardapio.component.scss'
})
export class CardapioComponent implements OnInit {
  produtos: Produto[] = [];
  carregando = true;
  erro = false;

  constructor(private produtoService: ProdutoService) { }

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.carregando = true;
    this.erro = false;

    this.produtoService.getProdutos().subscribe({
      next: (produtos) => {
        this.produtos = produtos;
        this.carregando = false;
      },
      error: (error) => {
        console.error('Erro ao carregar produtos:', error);
        this.erro = true;
        this.carregando = false;
      }
    });
  }
}
