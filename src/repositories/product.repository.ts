import { CreateProductDTO, UpdateProductDTO } from '../types/product.types';
import { prisma } from '../config/prisma';

export class ProductRepository {
  async create(data: CreateProductDTO) {
    return prisma.product.create({
      data,
    });
  }

  async findAll() {
    return prisma.product.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async count() {
    return prisma.product.count();
  }

  async findById(id: number) {
    return prisma.product.findUnique({
      where: { id },
    });
  }

  async findByName(name: string) {
    return prisma.product.findMany({
      where: {
        nome: {
          contains: name,
        },
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async update(id: number, data: UpdateProductDTO) {
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.product.delete({
      where: { id },
    });
  }
}
