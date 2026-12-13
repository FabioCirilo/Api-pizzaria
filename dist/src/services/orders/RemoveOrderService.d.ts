interface OrderRequest {
    order_id: string;
}
declare class RemoveOrderService {
    execute({ order_id }: OrderRequest): Promise<{
        id: string;
        table: number;
        status: boolean;
        draft: boolean;
        name: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
}
export { RemoveOrderService };
//# sourceMappingURL=RemoveOrderService.d.ts.map