import prismaClient from '../../prisma/index.js'

interface ProductsRequest {
  name: string
  description: string
  price: number
  image: string
  category_id: string
}

class CreateProductsService {
  async execute({ name, description, price, image }: ProductsRequest) {
    // const product = await prismaClient.product.create({
    //   data: {
    //     name: name,
    //     description: description,
    //     price: price,
    //     image: image
    //   }
    // })

    return { ok: true }
  }
}

export { CreateProductsService }
