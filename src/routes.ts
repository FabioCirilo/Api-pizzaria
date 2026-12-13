import { Router, type Response, type Request } from 'express'
import multer from 'multer'
import { CreateUserController } from './controllers/user/CreateUserController.js'
import { AuthUserController } from './controllers/user/AuthUserController.js'
import { DetailUserController } from './controllers/user/DetailUserController.js'
import isAuthenticated from './middlewares/isAuthenticated.js'
import { CreateCategoryController } from './controllers/category/CreateCategoryController.js'
import { ListCategoryController } from './controllers/category/ListCategoryController.js'
import { CreateProductsController } from './controllers/products/CreateProductsController.js'

import uploadConfig from '../src/config/multer.js'
import { ListByCategoryController } from './controllers/products/ListByCategoryController.js'
import { CreateOrderController } from './controllers/orders/CreateOrderController.js'
import { RemoveOrderController } from './controllers/orders/RemoveOrderController.js'
import { AddItemController } from './controllers/orders/AddItemController.js'
import { RemoveItemController } from './controllers/orders/RemoveItemController.js'
import { SendOrderController } from './controllers/orders/SendOrderController.js'
import { ListOrderController } from './controllers/orders/ListOrderController.js'
import { DetailOrderController } from './controllers/orders/DetailOrderController.js'
import { FinishOrderController } from './controllers/orders/FinishOrderController.js'

const router = Router()

const upload = multer(uploadConfig.upload('./tmp'))

// * rota para criar um usuário
router.post('/users', CreateUserController.prototype.handle)
router.post('/session', AuthUserController.prototype.handle)
router.get('/me', isAuthenticated, DetailUserController.prototype.handle)

// * Rotas da categorias
router.post(
  '/category',
  isAuthenticated,
  CreateCategoryController.prototype.handle
)
router.get(
  '/listCategory',
  isAuthenticated,
  ListCategoryController.prototype.handle
)

// * Rotas de produtos
// router.post(
//   '/product',
//   isAuthenticated,
//   upload.single('file'),
//   CreateProductsController.prototype.handle
// )
router.post(
  '/product',
  isAuthenticated,
  CreateProductsController.prototype.handle
)
router.get(
  '/category/product',
  isAuthenticated,
  ListByCategoryController.prototype.handle
)

// * Rotas do pedido (orders)
router.post('/order', isAuthenticated, CreateOrderController.prototype.handle)
router.delete('/order', isAuthenticated, RemoveOrderController.prototype.handle)

router.post('/order/add', isAuthenticated, AddItemController.prototype.handle)
router.delete(
  '/order/remove',
  isAuthenticated,
  RemoveItemController.prototype.handle
)
router.put('/order/send', isAuthenticated, SendOrderController.prototype.handle)
router.get('/listOrders', isAuthenticated, ListOrderController.prototype.handle)
router.get(
  '/order/detail',
  isAuthenticated,
  DetailOrderController.prototype.handle
)
router.put(
  '/order/finish',
  isAuthenticated,
  FinishOrderController.prototype.handle
)

export { router }
