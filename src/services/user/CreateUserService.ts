import prismaClient from '../../prisma/index.js'

interface UserRequest {
  name: string
  email: string
  password: string
}

class CreateUserService {
  async execute({ name, email, password }: UserRequest) {
    // * Verificar se enviou um email
    if (!email) {
      throw new Error('Email incorrect')
    }

    // * Verificar se o email ja existe
    const userAlreadyExists = await prismaClient.user.findFirst({
      where: {
        email: email
      }
    })

    if (userAlreadyExists) {
      throw new Error('User already exist')
    }

    // ! Criar usuario

    const user = await prismaClient.user.create({
      data: {
        name: name,
        email: email,
        password: password
      },
      select: {
        id: true,
        name: true,
        email: true
      }
    })

    return user
  }
}

export { CreateUserService }
