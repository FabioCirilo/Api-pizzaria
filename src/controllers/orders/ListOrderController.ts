import type { Request, Response } from 'express'
import { ListOrderService } from '../../services/orders/ListOrderService.js'

class ListOrderController {
  async handle(req: Request, res: Response) {
    const listOrder = new ListOrderService()

    const order = await listOrder.execute()

    return res.json(order)
  }
}

export { ListOrderController }
