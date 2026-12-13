interface ItemRequest {
    item_id: string;
}
declare class RemoveItemService {
    execute({ item_id }: ItemRequest): Promise<{
        id: string;
        amount: number;
        orderId: string;
        productId: string;
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
}
export { RemoveItemService };
//# sourceMappingURL=RemoveItemService.d.ts.map