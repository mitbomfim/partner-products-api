import { ProductRepository } from '../repositories/product.repository';
import { CreateProductDTO, UpdateProductDTO } from '../types/product.types';

export class ProductService {
  private repository: ProductRepository;

  constructor() {
    this.repository = new ProductRepository();
  }

  async create(data: CreateProductDTO) {
    this.validateCreateData(data);
    return this.repository.create(data);
  }

  async findAll() {
    return this.repository.findAll();
  }

  async count() {
    const total = await this.repository.count();

    return {
      total,
    };
  }

  async findById(id: number) {
    this.validateId(id);

    const product = await this.repository.findById(id);

    if (!product) {
      throw new Error('Produto não encontrado');
    }

    return product;
  }

  async findByName(name: string) {
    if (!name || !name.trim()) {
      throw new Error('O nome é obrigatório para a busca');
    }

    return this.repository.findByName(name);
  }

  async update(id: number, data: UpdateProductDTO) {
    this.validateId(id);
    this.validateUpdateData(data);

    const existingProduct = await this.repository.findById(id);

    if (!existingProduct) {
      throw new Error('Produto não encontrado');
    }

    return this.repository.update(id, data);
  }

  async delete(id: number) {
    this.validateId(id);

    const existingProduct = await this.repository.findById(id);

    if (!existingProduct) {
      throw new Error('Produto não encontrado');
    }

    await this.repository.delete(id);

    return {
      message: 'Produto removido com sucesso',
    };
  }

  private validateCreateData(data: CreateProductDTO) {
    if (!data.nome || !data.nome.trim()) {
      throw new Error('O nome do produto é obrigatório');
    }

    if (!data.descricao || !data.descricao.trim()) {
      throw new Error('A descrição do produto é obrigatória');
    }

    if (!data.categoria || !data.categoria.trim()) {
      throw new Error('A categoria do produto é obrigatória');
    }

    if (data.preco <= 0) {
      throw new Error('O preço deve ser maior que zero');
    }

    if (data.quantidadeEstoque < 0) {
      throw new Error('A quantidade em estoque não pode ser negativa');
    }
  }

  private validateUpdateData(data: UpdateProductDTO) {
    if (data.nome !== undefined && !data.nome.trim()) {
      throw new Error('O nome do produto não pode ser vazio');
    }

    if (data.descricao !== undefined && !data.descricao.trim()) {
      throw new Error('A descrição do produto não pode ser vazia');
    }

    if (data.categoria !== undefined && !data.categoria.trim()) {
      throw new Error('A categoria do produto não pode ser vazia');
    }

    if (data.preco !== undefined && data.preco <= 0) {
      throw new Error('O preço deve ser maior que zero');
    }

    if (data.quantidadeEstoque !== undefined && data.quantidadeEstoque < 0) {
      throw new Error('A quantidade em estoque não pode ser negativa');
    }
  }

  private validateId(id: number) {
    if (!id || Number.isNaN(id) || id <= 0) {
      throw new Error('ID inválido');
    }
  }
}
