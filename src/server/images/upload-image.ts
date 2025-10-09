'use server'

import imagekit from '@/lib/imagekit'
import { actionClient } from '@/lib/safe-actions'
import { uploadImageSchema } from '../schema/schema-upload-image'
import { z } from 'zod'

const deleteImageSchema = z.object({
  fileId: z.string().min(1, 'File ID es requerido'),
})

export const uploadImageAction = actionClient
  .inputSchema(uploadImageSchema)
  .action(async ({ parsedInput: { imageData, fileName, folder } }) => {
    try {
      // Convertir data URL a buffer
      const base64Data = imageData.replace(/^data:image\/[a-z]+;base64,/, '')
      const buffer = Buffer.from(base64Data, 'base64')

      // Generar nombre de archivo único
      const timestamp = Date.now()
      const finalFileName = fileName || `image-${timestamp}.png`

      // Upload to ImageKit
      const result = await imagekit.upload({
        file: buffer,
        fileName: finalFileName,
        folder: folder || 'ImgGrupos', // Default to ImgGrupos, but allow custom folder
        useUniqueFileName: true,
      })

      return {
        success: true,
        url: result.url,
        fileId: result.fileId,
        thumbnailUrl: result.thumbnailUrl,
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      throw new Error('Error al subir la imagen')
    }
  })

export const deleteImageAction = actionClient
  .inputSchema(deleteImageSchema)
  .action(async ({ parsedInput: { fileId } }) => {
    try {
      // Delete image from ImageKit
      await imagekit.deleteFile(fileId)

      return {
        success: true,
        message: 'Imagen eliminada exitosamente'
      }
    } catch (error) {
      console.error('Error deleting image:', error)
      throw new Error('Error al eliminar la imagen')
    }
  })