interface DetailsProps {
  id: string
  name: string
  email: string
}

class DetailUserService {
  async execute() {
    return { ok: true }
  }
}

export { DetailUserService }
