import prismaClient from '../../prisma/index.js';
class CreateProductsService {
    async execute({ name, description, price, image, category_id }) {
        const parsedPrice = Number(price);
        if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
            throw new Error('Preço inválido');
        }
        const product = await prismaClient.product.create({
            data: {
                name: name,
                description: description,
                price: parsedPrice,
                image: image,
                categoryId: category_id
            },
            select: {
                name: true,
                description: true,
                price: true,
                image: true,
                categoryId: true
            }
        });
        return product;
    }
}
export { CreateProductsService };
//# sourceMappingURL=CreateProductsService.js.map