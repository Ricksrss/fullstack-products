import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { createProductSchema, updateProductSchema } from '../validators/productSchemas';

function mapProduct(p: any) {
  const price =
    p?.price && typeof p.price === 'object' && 'toNumber' in p.price
      ? (p.price as any).toNumber()
      : Number(p.price);
  return { ...p, price };
}

export async function listProducts(_req: Request, res: Response, next: NextFunction) {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(products.map(mapProduct));
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(mapProduct(product));
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createProductSchema.parse(req.body);
    const created = await prisma.product.create({
      data: {
        name: parsed.name,
        price: parsed.price,
        stock: parsed.stock ?? 0,
      },
    });
    res.status(201).json(mapProduct(created));
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const parsed = updateProductSchema.parse(req.body);
    const updated = await prisma.product.update({
      where: { id },
      data: parsed,
    });
    res.json(mapProduct(updated));
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    await prisma.product.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
