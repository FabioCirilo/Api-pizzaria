import prismaClient from '../../prisma/index.js';
class AddItemService {
    async execute({ amount, order_id, product_id }) {
        const order = await prismaClient.item.create({
            data: {
                amount: amount,
                orderId: order_id,
                productId: product_id
            },
            select: {
                id: true,
                amount: true,
                orderId: true,
                productId: true
            }
        });
        return order;
    }
}
export { AddItemService };
//# sourceMappingURL=AddItemService.js.map