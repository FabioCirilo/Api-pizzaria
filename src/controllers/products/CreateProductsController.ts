import type { Request, Response } from 'express'
import { CreateProductsService } from '../../services/products/CreateProductsService.js'

class CreateProductsController {
  async handle(req: Request, res: Response) {
    const { name, description, price, category_id } = req.body

    const createProductsService = new CreateProductsService()

    if (!req.file) {
      throw new Error('Error upload file')
    } else {
      const { filename, originalname } = req.file

      console.log(filename)

      var product = await createProductsService.execute({
        name,
        description,
        price,
        image: '',
        category_id
      })
    }

    return res.json(product)
  }
}

export { CreateProductsController }
