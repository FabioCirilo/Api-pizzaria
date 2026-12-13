interface UserRequest {
    name: string;
    email: string;
    password: string;
}
declare class CreateUserService {
    execute({ name, email, password }: UserRequest): Promise<{
        email: string;
        id: string;
        name: string;
    }>;
}
export { CreateUserService };
//# sourceMappingURL=CreateUserService.d.ts.map