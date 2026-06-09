import { Router } from 'express';
import { body, param, query } from 'express-validator';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct
} from '../controllers/productController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

export const productRouter = Router();

const productValidation = [
  body('name').trim().isLength({ min: 2, max: 120 }),
  body('description').trim().isLength({ min: 5, max: 1000 }),
  body('price').isFloat({ min: 0 }),
  body('stock').isInt({ min: 0 }),
  body('active').optional().isBoolean()
];

const idValidation = [param('id').isMongoId()];

/**
 * @openapi
 * /api/products:
 *   get:
 *     tags: [Products]
 *     summary: Llista productes paginats
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *     responses:
 *       200: { description: Productes paginats }
 */
productRouter.get(
  '/',
  [query('page').optional().isInt({ min: 1 }), query('limit').optional().isInt({ min: 1, max: 50 })],
  validate,
  listProducts
);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Detall de producte
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Producte }
 *       404: { description: Producte no trobat }
 */
productRouter.get('/:id', idValidation, validate, getProduct);

/**
 * @openapi
 * /api/products:
 *   post:
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     summary: Crea producte
 *     responses:
 *       201: { description: Producte creat }
 *       403: { description: Permisos insuficients }
 */
productRouter.post('/', authenticate, authorize('admin'), productValidation, validate, createProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     summary: Actualitza producte
 *     responses:
 *       200: { description: Producte actualitzat }
 *       403: { description: Permisos insuficients }
 */
productRouter.put(
  '/:id',
  authenticate,
  authorize('admin'),
  [...idValidation, ...productValidation],
  validate,
  updateProduct
);

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     summary: Elimina producte
 *     responses:
 *       204: { description: Producte eliminat }
 *       403: { description: Permisos insuficients }
 */
productRouter.delete('/:id', authenticate, authorize('admin'), idValidation, validate, deleteProduct);
