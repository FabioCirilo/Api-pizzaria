import { Router, type Response, type Request } from 'express'

const router = Router()

router.get('/test', (req: Request, res: Response) => {
  return res.json({ nome: 'Dev Bebado' })
})

export { router }
