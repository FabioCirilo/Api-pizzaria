import type { Request, Response } from 'express'
import { CreateProductsService } from '../../services/products/CreateProductsService.js'

class CreateProductsController {
  async handle(req: Request, res: Response) {
    const { name, description, price, category_id } = req.body

    let image = ''

    const createProductsService = new CreateProductsService()

    const product = await createProductsService.execute({
      name,
      description,
      price,
      image,
      category_id
    })

    return res.json(product)
  }
}

export { CreateProductsController }
