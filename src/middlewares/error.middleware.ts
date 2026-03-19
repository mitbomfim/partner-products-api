import { Request, Response, NextFunction } from 'express';

export function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const message = error.message || 'Erro interno do servidor';

  if (
    message.includes('não encontrado') ||
    message.includes('inválido') ||
    message.includes('obrigatório') ||
    message.includes('vazia') ||
    message.includes('vazio') ||
    message.includes('maior que zero') ||
    message.includes('negativa')
  ) {
    const statusCode = message.includes('não encontrado') ? 404 : 400;

    return res.status(statusCode).json({
      success: false,
      message,
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Erro interno do servidor',
  });
}
