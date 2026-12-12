import prismaClient from '../../prisma/index.js'

interface OrderRequest {
  order_id: string
}

class DetailOrderService {
  async execute({ order_id }: OrderRequest) {
    const order = await prismaClient.item.findMany({
      where: {
        orderId: order_id
      },
      include: {
        product: true,
        order: true
      }
    })

    return order
  }
}

export { DetailOrderService }
