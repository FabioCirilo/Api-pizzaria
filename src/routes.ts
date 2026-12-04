import { Router, type Response, type Request } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'

const router = Router()
// * rota para criar um usuário
router.post('/users', CreateUserController.prototype.handle)

export { router }
