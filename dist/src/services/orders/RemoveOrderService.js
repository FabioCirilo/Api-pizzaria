import prismaClient from '../../prisma/index.js';
class RemoveOrderService {
    async execute({ order_id }) {
        const order = await prismaClient.order.delete({
            where: {
                id: order_id
            }
        });
        return order;
    }
}
export { RemoveOrderService };
//# sourceMappingURL=RemoveOrderService.js.map