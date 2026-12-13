interface ProductRequest {
    category_id: string;
}
declare class ListByCategoryService {
    execute({ category_id }: ProductRequest): Promise<{
        id: string;
        name: string;
        description: string | null;
        price: number;
        image: string | null;
        categoryId: string;
        createdAt: Date | null;
        updatedAt: Date | null;
    }[]>;
}
export { ListByCategoryService };
//# sourceMappingURL=ListByCategoryService.d.ts.map