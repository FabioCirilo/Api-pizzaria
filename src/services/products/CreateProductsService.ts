import prismaClient from '../../prisma/index.js'

interface ProductsRequest {
  name: string
  description: string
  price: number | string
  image: string
  category_id: string
}

class CreateProductsService {
  async execute({
    name,
    description,
    price,
    image,
    category_id
  }: ProductsRequest) {
    const parsedPrice = Number(price)

    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      throw new Error('Preço inválido')
    }

    const product = await prismaClient.product.create({
      data: {
        name: name,
        description: description,
        price: parsedPrice,
        image: image,
        categoryId: category_id
      },
      select: {
        name: true,
        description: true,
        price: true,
        image: true,
        categoryId: true
      }
    })

    return product
  }
}

export { CreateProductsService }
