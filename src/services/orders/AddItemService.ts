import prismaClient from '../../prisma/index.js'

interface ItemRequest {
  amount: number
  order_id: string
  product_id: string
}

class AddItemService {
  async execute({ amount, order_id, product_id }: ItemRequest) {
    const order = await prismaClient.item.create({
      data: {
        amount: amount,
        orderId: order_id,
        productId: product_id
      },
      select: {
        id: true,
        amount: true,
        orderId: true,
        productId: true
      }
    })

    return order
  }
}

export { AddItemService }
