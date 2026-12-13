interface ItemRequest {
    amount: number;
    order_id: string;
    product_id: string;
}
declare class AddItemService {
    execute({ amount, order_id, product_id }: ItemRequest): Promise<{
        amount: number;
        id: string;
        orderId: string;
        productId: string;
    }>;
}
export { AddItemService };
//# sourceMappingURL=AddItemService.d.ts.map