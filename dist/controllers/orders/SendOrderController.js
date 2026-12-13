import { SendOrderService } from '../../services/orders/SendOrderService.js';
class SendOrderController {
    async handle(req, res) {
        const { order_id } = req.body;
        const sendOrder = new SendOrderService();
        const send = await sendOrder.execute({ order_id });
        return res.json(send);
    }
}
export { SendOrderController };
//# sourceMappingURL=SendOrderController.js.map