import { CreateOrderService } from '../../services/orders/CreateOrderService.js';
class CreateOrderController {
    async handle(req, res) {
        const { table, name } = req.body;
        const createOrder = new CreateOrderService();
        const order = await createOrder.execute({ table, name });
        return res.json(order);
    }
}
export { CreateOrderController };
//# sourceMappingURL=CreateOrderController.js.map