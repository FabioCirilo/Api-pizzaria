import express, {
  type Request,
  type Response,
  type NextFunction
} from 'express'
import { router } from './routes.js'
import cors from 'cors'
import path from 'node:path'
import fileUpload from 'express-fileupload'

const app = express()
app.use(express.json())
app.use(cors())

app.use(
  fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 } // Mandar imagem de no maximo 50mb
  })
)

app.use(router)

app.use('/files', express.static(path.resolve('tmp')))

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof Error) {
    // ! se for uma instância de erro, retorna o status 400 e a mensagem de erro
    return res.status(400).json({
      error: err.message
    })
  }

  return res.status(500).json({
    status: 'error',
    message: 'Internal server error.'
  })
})

app.listen(process.env.PORT, () => {
  console.log('Servidor online na porta 3333')
})
