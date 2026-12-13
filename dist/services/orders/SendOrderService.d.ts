interface OrderRequest {
    order_id: string;
}
declare class SendOrderService {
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
export { SendOrderService };
//# sourceMappingURL=SendOrderService.d.ts.map