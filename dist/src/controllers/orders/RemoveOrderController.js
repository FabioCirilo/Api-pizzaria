import { RemoveOrderService } from '../../services/orders/RemoveOrderService.js';
class RemoveOrderController {
    async handle(req, res) {
        const order_id = req.query.order_id;
        const removeOrder = new RemoveOrderService();
        const order = await removeOrder.execute({ order_id });
        return res.send();
    }
}
export { RemoveOrderController };
//# sourceMappingURL=RemoveOrderController.js.map