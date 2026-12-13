interface FinishRequest {
    order_id: string;
}
declare class FinishOrderService {
    execute({ order_id }: FinishRequest): Promise<{
        id: string;
        table: number;
        status: boolean;
        draft: boolean;
        name: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
}
export { FinishOrderService };
//# sourceMappingURL=FinishOrderService.d.ts.map