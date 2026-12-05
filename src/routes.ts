import { Router, type Response, type Request } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'
import { AuthUserController } from './controllers/user/AuthUserController.js'
import { DetailUserController } from './controllers/user/DetailUserController.js'
import isAuthenticated from './middlewares/isAuthenticated.js'

const router = Router()
// * rota para criar um usuário
router.post('/users', CreateUserController.prototype.handle)
router.post('/session', AuthUserController.prototype.handle)
router.get('/me', isAuthenticated, DetailUserController.prototype.handle)

export { router }
