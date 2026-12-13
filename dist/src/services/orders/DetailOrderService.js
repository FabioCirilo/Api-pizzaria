import prismaClient from '../../prisma/index.js';
class DetailOrderService {
    async execute({ order_id }) {
        const order = await prismaClient.item.findMany({
            where: {
                orderId: order_id
            },
            include: {
                product: true,
                order: true
            }
        });
        return order;
    }
}
export { DetailOrderService };
//# sourceMappingURL=DetailOrderService.js.map