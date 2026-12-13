import { ListOrderService } from '../../services/orders/ListOrderService.js';
class ListOrderController {
    async handle(req, res) {
        const listOrder = new ListOrderService();
        const order = await listOrder.execute();
        return res.json(order);
    }
}
export { ListOrderController };
//# sourceMappingURL=ListOrderController.js.map