export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Partner Products API',
    version: '1.0.0',
    description:
      'API REST para gerenciamento de produtos, desenvolvida em arquitetura MVC.',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local',
    },
  ],
  paths: {
    '/products': {
      get: {
        summary: 'Lista todos os produtos',
        responses: {
          '200': {
            description: 'Lista de produtos retornada com sucesso',
          },
        },
      },
      post: {
        summary: 'Cria um novo produto',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nome: { type: 'string', example: 'Notebook Dell Inspiron' },
                  descricao: {
                    type: 'string',
                    example: 'Notebook 16GB RAM SSD 512GB',
                  },
                  preco: { type: 'number', example: 4599.9 },
                  categoria: { type: 'string', example: 'Informática' },
                  quantidadeEstoque: { type: 'integer', example: 10 },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Produto criado com sucesso',
          },
        },
      },
    },
    '/products/count': {
      get: {
        summary: 'Retorna a contagem total de produtos',
        responses: {
          '200': {
            description: 'Contagem retornada com sucesso',
          },
        },
      },
    },
    '/products/{id}': {
      get: {
        summary: 'Busca um produto por ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        responses: {
          '200': { description: 'Produto encontrado' },
          '404': { description: 'Produto não encontrado' },
        },
      },
      put: {
        summary: 'Atualiza um produto por ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nome: { type: 'string' },
                  descricao: { type: 'string' },
                  preco: { type: 'number' },
                  categoria: { type: 'string' },
                  quantidadeEstoque: { type: 'integer' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Produto atualizado com sucesso' },
          '404': { description: 'Produto não encontrado' },
        },
      },
      delete: {
        summary: 'Remove um produto por ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        responses: {
          '200': { description: 'Produto removido com sucesso' },
          '404': { description: 'Produto não encontrado' },
        },
      },
    },
    '/products/name/{name}': {
      get: {
        summary: 'Busca produtos por nome',
        parameters: [
          {
            name: 'name',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          '200': {
            description: 'Busca realizada com sucesso',
          },
        },
      },
    },
  },
};
