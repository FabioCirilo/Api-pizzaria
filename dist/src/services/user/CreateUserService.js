import { hash } from 'bcryptjs';
import prismaClient from '../../prisma/index.js';
class CreateUserService {
    async execute({ name, email, password }) {
        // * Verificar se enviou um email
        if (!email) {
            throw new Error('Email incorrect');
        }
        // * Verificar se o email ja existe
        const userAlreadyExists = await prismaClient.user.findFirst({
            where: {
                email: email
            }
        });
        if (userAlreadyExists) {
            throw new Error('User already exist');
        }
        // ! Criptografar a password
        const passwordHash = await hash(password, 8);
        // ! Criar usuario
        const user = await prismaClient.user.create({
            data: {
                name: name,
                email: email,
                password: passwordHash
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        });
        return user;
    }
}
export { CreateUserService };
//# sourceMappingURL=CreateUserService.js.map