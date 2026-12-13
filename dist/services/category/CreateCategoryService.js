import prismaClient from '../../prisma/index.js';
class CreateCategoryService {
    async execute({ name }) {
        if (name === '') {
            throw new Error('Nome invalido');
        }
        const category = await prismaClient.category.create({
            data: {
                name: name
            },
            select: {
                id: true,
                name: true
            }
        });
        return category;
    }
}
export { CreateCategoryService };
//# sourceMappingURL=CreateCategoryService.js.map