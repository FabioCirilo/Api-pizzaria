import { AddItemService } from '../../services/orders/AddItemService.js';
class AddItemController {
    async handle(req, res) {
        const { amount, order_id, product_id } = req.body;
        const addItem = new AddItemService();
        const item = await addItem.execute({ amount, order_id, product_id });
        return res.json(item);
    }
}
export { AddItemController };
//# sourceMappingURL=AddItemController.js.map