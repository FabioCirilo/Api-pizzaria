import prismaClient from '../../prisma/index.js';
class ListByCategoryService {
    async execute({ category_id }) {
        const findByCategory = await prismaClient.product.findMany({
            where: {
                categoryId: category_id
            }
        });
        return findByCategory;
    }
}
export { ListByCategoryService };
//# sourceMappingURL=ListByCategoryService.js.map