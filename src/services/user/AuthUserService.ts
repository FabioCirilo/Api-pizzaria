import { compare } from 'bcryptjs'
import prismaClient from '../../prisma/index.js'

interface AuthRequest {
  email: string
  password: string
}

class AuthUserService {
  async execute({ email, password }: AuthRequest) {
    // * Verificar se o email existe
    const user = await prismaClient.user.findFirst({
      where: {
        email: email
      }
    })

    if (!user) {
      throw new Error('Email ou senha incorrecta ')
    }

    // TODO: Verificar se a senha que ele mandou está correcta
    const passwordMatch = await compare(password, user.password)

    if (!passwordMatch) {
      throw new Error('Email ou senha incorrecta ')
    }

    // ! Gerar o jwt e devolcer os dados do usuario: nome, email e id

    return { ok: true }
  }
}

export { AuthUserService }
