interface CategoryProps {
    name: string;
}
declare class CreateCategoryService {
    execute({ name }: CategoryProps): Promise<{
        id: string;
        name: string;
    }>;
}
export { CreateCategoryService };
//# sourceMappingURL=CreateCategoryService.d.ts.map