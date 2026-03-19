export interface CreateProductDTO {
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  quantidadeEstoque: number;
}

export interface UpdateProductDTO {
  nome?: string;
  descricao?: string;
  preco?: number;
  categoria?: string;
  quantidadeEstoque?: number;
}
