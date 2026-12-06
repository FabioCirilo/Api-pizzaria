import type { Request, Response } from 'express'
import { RemoveItemService } from '../../services/orders/RemoveItemService.js'

class RemoveItemController {
  async handle(req: Request, res: Response) {
    const item_id = req.query.item_id as string

    const removeItem = new RemoveItemService()

    const item = await removeItem.execute({ item_id })

    return res.send()
  }
}

export { RemoveItemController }
