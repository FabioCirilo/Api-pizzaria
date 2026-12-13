import type { Request, Response } from 'express'
import { CreateProductsService } from '../../services/products/CreateProductsService.js'
import type { UploadedFile } from 'express-fileupload'
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
})

class CreateProductsController {
  async handle(req: Request, res: Response) {
    const { name, description, price, category_id } = req.body

    const createProductsService = new CreateProductsService()

    if (!req.files || Object.keys(req.files).length === 0) {
      throw new Error('Error upload file image')
    } else {
      //const { filename: image, originalname } = req.file
      const file: UploadedFile = req.files['file']

      const resultFile = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({}, function (error, result) {
            if (error) {
              reject(error)
              return
            }

            resolve(result)
          })
          .end(file.data)
      })

      console.log(resultFile)
      return res.json({})

      // var product = await createProductsService.execute({
      //   name,
      //   description,
      //   price,
      //   image,
      //   category_id
      // })
    }

    // return res.json(product)
  }
}

export { CreateProductsController }
