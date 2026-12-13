import { RemoveItemService } from '../../services/orders/RemoveItemService.js';
class RemoveItemController {
    async handle(req, res) {
        const item_id = req.query.item_id;
        const removeItem = new RemoveItemService();
        const item = await removeItem.execute({ item_id });
        return res.send();
    }
}
export { RemoveItemController };
//# sourceMappingURL=RemoveItemController.js.map