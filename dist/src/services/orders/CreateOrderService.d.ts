interface OrderRequest {
    table: number;
    name: string;
}
declare class CreateOrderService {
    execute({ table, name }: OrderRequest): Promise<{
        id: string;
        table: number;
        status: boolean;
        draft: boolean;
        name: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
}
export { CreateOrderService };
//# sourceMappingURL=CreateOrderService.d.ts.map