interface OrderRequest {
    order_id: string;
}
declare class DetailOrderService {
    execute({ order_id }: OrderRequest): Promise<({
        order: {
            id: string;
            table: number;
            status: boolean;
            draft: boolean;
            name: string | null;
            createdAt: Date | null;
            updatedAt: Date | null;
        };
        product: {
            id: string;
            name: string;
            description: string | null;
            price: number;
            image: string | null;
            categoryId: string;
            createdAt: Date | null;
            updatedAt: Date | null;
        };
    } & {
        id: string;
        amount: number;
        orderId: string;
        productId: string;
        createdAt: Date | null;
        updatedAt: Date | null;
    })[]>;
}
export { DetailOrderService };
//# sourceMappingURL=DetailOrderService.d.ts.map