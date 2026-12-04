import { Router, type Response, type Request } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'
import { AuthUserController } from './controllers/user/AuthUserController.js'

const router = Router()
// * rota para criar um usuário
router.post('/users', CreateUserController.prototype.handle)
router.post('/session', AuthUserController.prototype.handle)

export { router }
