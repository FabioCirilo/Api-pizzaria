import { FinishOrderService } from '../../services/orders/FinishOrderService.js';
class FinishOrderController {
    async handle(req, res) {
        const { order_id } = req.body;
        const finishOrder = new FinishOrderService();
        const order = await finishOrder.execute({ order_id });
        return res.json(order);
    }
}
export { FinishOrderController };
//# sourceMappingURL=FinishOrderController.js.map