"use server"

import sharp from "sharp"
import imagekit from "@/lib/imagekit"
import { actionClient } from "@/lib/safe-actions"
import { uploadImageSchema } from "../schema/schema-upload-image"
import { z } from "zod"

const deleteImageSchema = z.object({
  fileId: z.string().min(1, "File ID es requerido"),
})

export const uploadImageAction = actionClient
  .inputSchema(uploadImageSchema)
  .action(async ({ parsedInput: { imageData, fileName, folder } }) => {
    try {
      const base64Data = imageData.replace(/^data:image\/[a-z]+;base64,/, "")
      let buffer: Buffer = Buffer.from(base64Data, "base64")
      const timestamp = Date.now()
      const finalFileName = fileName || `image-${timestamp}.png`
      const isMovieImage = folder?.includes("ImgPelis") || folder?.includes("Pelis")
      if (isMovieImage) {
        try {
          const resizedBuffer = await sharp(buffer as Buffer)
            .resize(400, 600, {
              fit: "inside",
              withoutEnlargement: true,
            })
            .jpeg({ quality: 80 })
            .toBuffer()

          buffer = resizedBuffer
        } catch (resizeError) {
          console.warn("Error al redimensionar imagen:", resizeError)
        }
      }
      const result = await imagekit.upload({
        file: buffer,
        fileName: finalFileName,
        folder: folder || "ImgGrupos",
        useUniqueFileName: true,
      })

      return {
        success: true,
        url: result.url,
        fileId: result.fileId,
        thumbnailUrl: result.thumbnailUrl,
      }
    } catch (error) {
      console.error("Error uploading image:", error)
      throw new Error("Error al subir la imagen")
    }
  })

export const deleteImageAction = actionClient
  .inputSchema(deleteImageSchema)
  .action(async ({ parsedInput: { fileId } }) => {
    try {
      await imagekit.deleteFile(fileId)
      return {
        success: true,
        message: "Imagen eliminada exitosamente"
      }
    } catch (error) {
      console.error("Error deleting image:", error)
      throw new Error("Error al eliminar la imagen")
    }
  })