import { DetailOrderService } from '../../services/orders/DetailOrderService.js';
class DetailOrderController {
    async handle(req, res) {
        const order_id = req.query.order_id;
        const detailOrder = new DetailOrderService();
        const order = await detailOrder.execute({ order_id });
        return res.json(order);
    }
}
export { DetailOrderController };
//# sourceMappingURL=DetailOrderController.js.map