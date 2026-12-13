declare class ListOrderService {
    execute(): Promise<{
        id: string;
        table: number;
        status: boolean;
        draft: boolean;
        name: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
    }[]>;
}
export { ListOrderService };
//# sourceMappingURL=ListOrderService.d.ts.map