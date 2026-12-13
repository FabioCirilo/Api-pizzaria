interface ProductsRequest {
    name: string;
    description: string;
    price: number | string;
    image: string;
    category_id: string;
}
declare class CreateProductsService {
    execute({ name, description, price, image, category_id }: ProductsRequest): Promise<{
        categoryId: string;
        description: string;
        image: string;
        name: string;
        price: number;
    }>;
}
export { CreateProductsService };
//# sourceMappingURL=CreateProductsService.d.ts.map