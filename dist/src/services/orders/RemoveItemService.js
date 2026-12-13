import prismaClient from '../../prisma/index.js';
class RemoveItemService {
    async execute({ item_id }) {
        const item = await prismaClient.item.delete({
            where: {
                id: item_id
            }
        });
        return item;
    }
}
export { RemoveItemService };
//# sourceMappingURL=RemoveItemService.js.map