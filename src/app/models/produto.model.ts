export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}
