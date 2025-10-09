'use server'

import z from 'zod'

import { prisma } from '@/lib/prisma'
import { uploadImageAction } from '../images/upload-image'

const createMovieSchema = z.object({
  title: z.string().min(1, 'El título es requerido').max(70, 'El título no puede exceder 70 caracteres').trim(),
  description: z.string().max(1000, 'La descripción no puede exceder 1000 caracteres').optional(),
  year: z.number().int().min(1888, 'El año debe ser 1888 o posterior').max(new Date().getFullYear(), 'El año no puede ser del futuro').optional(),
  imageUrl: z.string().refine((val) => {
    if (!val || val === '') { return true } // Allow empty
    if (val.startsWith('data:')) { return true } // Allow data URLs (base64)
    try {
      const url = new URL(val)
      return url.protocol === 'http:' || url.protocol === 'https:' // Allow HTTP/HTTPS URLs
    } catch {
      return false
    }
  }, 'La URL de la imagen debe ser válida').optional().or(z.literal('')),
  links: z.array(z.string().min(1, 'Enlace no puede estar vacío')).optional(),
  groupId: z.string().min(1, 'El grupo es requerido').regex(/^[a-f\d]{24}$/i, 'ID de grupo inválido'),
  publisherId: z.string().min(1, 'El publicador es requerido').regex(/^[a-f\d]{24}$/i, 'ID de publicador inválido'),
}).strict()

const updateMovieSchema = z.object({
  movieId: z.string(),
  title: z.string().min(1, 'El título es requerido').max(200, 'El título no puede exceder 200 caracteres').trim(),
  description: z.string().max(1000, 'La descripción no puede exceder 1000 caracteres').optional(),
  year: z.number().int().min(1888, 'El año debe ser 1888 o posterior').max(new Date().getFullYear() + 1, 'El año no puede ser del futuro').optional(),
  imageUrl: z.string().refine((val) => {
    if (!val || val === '') { return true } // Allow empty
    if (val.startsWith('data:')) { return true } // Allow data URLs (base64)
    try {
      const url = new URL(val)
      return url.protocol === 'http:' || url.protocol === 'https:' // Allow HTTP/HTTPS URLs
    } catch {
      return false
    }
  }, 'La URL de la imagen debe ser válida').optional().or(z.literal('')),
  links: z.array(z.string().url('Cada enlace debe ser una URL válida')).optional(),
}).strict()

export async function updateMovieAction(formData: FormData) {
  try {
    const movieId = formData.get('movieId') as string
    const title = formData.get('title') as string
    const description = formData.get('description') as string | null
    const year = formData.get('year') ? parseInt(formData.get('year') as string) : undefined
    const imageUrl = formData.get('imageUrl') as string | null
    const links = (formData.getAll('links') as string[]).filter((link) => link.trim() !== '')

    // Validate input
    const validatedData = updateMovieSchema.parse({
      movieId,
      title,
      description: description || undefined,
      year,
      imageUrl: imageUrl || undefined,
      links: links.length > 0 ? links : undefined,
    })

    // Check if user is the publisher
    const movie = await prisma.movie.findUnique({
      where: { id: validatedData.movieId as string },
      select: { publisherId: true }
    })

    if (!movie) {
      throw new Error('Película no encontrada')
    }

    let finalImageUrl = validatedData.imageUrl
    let finalImageFileId: string | undefined

    // If we have an image (data URL or external URL), upload to ImageKit first
    if (validatedData.imageUrl) {
      if (validatedData.imageUrl.startsWith('data:')) {
        // Handle data URL (base64)
        console.log('Uploading updated movie image (data URL) to ImageKit...')
        const uploadResult = await uploadImageAction({
          imageData: validatedData.imageUrl,
          fileName: `movie-update-${Date.now()}.png`,
          folder: 'ImgPelis'
        })

        if (uploadResult.data?.success) {
          finalImageUrl = uploadResult.data.url
          finalImageFileId = uploadResult.data.fileId
          console.log('Movie image updated successfully:', finalImageUrl)
        } else {
          throw new Error('Error al subir la imagen actualizada de la película')
        }
      } else if (validatedData.imageUrl.startsWith('http')) {
        // Handle external URL - download and upload to ImageKit
        console.log('Downloading and uploading external movie image update to ImageKit...')
        try {
          const response = await fetch(validatedData.imageUrl)
          if (!response.ok) {
            throw new Error(`Failed to download image: ${response.status}`)
          }

          const arrayBuffer = await response.arrayBuffer()
          const buffer = Buffer.from(arrayBuffer)

          // Convert buffer to base64 data URL
          const base64Data = buffer.toString('base64')
          const mimeType = response.headers.get('content-type') || 'image/jpeg'
          const dataUrl = `data:${mimeType};base64,${base64Data}`

          const uploadResult = await uploadImageAction({
            imageData: dataUrl,
            fileName: `movie-external-update-${Date.now()}.png`,
            folder: 'ImgPelis'
          })

          if (uploadResult.data?.success) {
            finalImageUrl = uploadResult.data.url
            finalImageFileId = uploadResult.data.fileId
            console.log('External movie image update downloaded and uploaded successfully:', finalImageUrl)
          } else {
            throw new Error('Error al subir la imagen externa actualizada de la película')
          }
        } catch (error) {
          console.error('Error downloading external image for update:', error)
          throw new Error('Error al descargar la imagen externa para actualización')
        }
      }
    }

    // Update the movie
    const updatedMovie = await prisma.movie.update({
      where: { id: validatedData.movieId as string },
      data: {
        title: validatedData.title as string,
        description: validatedData.description,
        year: validatedData.year,
        imageUrl: finalImageUrl,
        imageFileId: finalImageFileId,
        links: validatedData.links,
      },
      include: {
        group: {
          select: {
            id: true,
            name: true,
          }
        }
      }
    })

    return updatedMovie
  } catch (error) {
    console.error('Error updating movie:', error)
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido al actualizar la película'
    console.error('Error message:', errorMessage)
    throw new Error(errorMessage)
  }
}

export async function createMovieAction(formData: FormData) {
  try {
    const title = formData.get('title') as string
    const description = formData.get('description') as string | null
    const year = formData.get('year') ? parseInt(formData.get('year') as string) : undefined
    const imageUrl = formData.get('imageUrl') as string | null
    const links = (formData.getAll('links') as string[]).filter((link) => link.trim() !== '')
    const groupId = formData.get('groupId') as string
    const publisherId = formData.get('publisherId') as string

    // Validate input
    const validatedData = createMovieSchema.parse({
      title,
      description: description || undefined,
      year,
      imageUrl: imageUrl || undefined,
      links: links.length > 0 ? links : undefined,
      groupId,
      publisherId,
    })

    // Verify user is member of the group
    const membership = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: validatedData.publisherId as string,
          groupId: validatedData.groupId as string
        }
      }
    })

    if (!membership) {
      throw new Error('No eres miembro de este grupo')
    }

    let finalImageUrl = validatedData.imageUrl
    let finalImageFileId: string | undefined

    // If we have an image (data URL or external URL), upload to ImageKit first
    if (validatedData.imageUrl) {
      if (validatedData.imageUrl.startsWith('data:')) {
        // Handle data URL (base64)
        console.log('Uploading movie image (data URL) to ImageKit...')
        const uploadResult = await uploadImageAction({
          imageData: validatedData.imageUrl,
          fileName: `movie-${Date.now()}.png`,
          folder: 'ImgPelis'
        })

        if (uploadResult.data?.success) {
          finalImageUrl = uploadResult.data.url
          finalImageFileId = uploadResult.data.fileId
          console.log('Movie image uploaded successfully:', finalImageUrl)
        } else {
          throw new Error('Error al subir la imagen de la película')
        }
      } else if (validatedData.imageUrl.startsWith('http')) {
        // Handle external URL - download and upload to ImageKit
        console.log('Downloading and uploading external movie image to ImageKit...')
        try {
          const response = await fetch(validatedData.imageUrl)
          if (!response.ok) {
            throw new Error(`Failed to download image: ${response.status}`)
          }

          const arrayBuffer = await response.arrayBuffer()
          const buffer = Buffer.from(arrayBuffer)

          // Convert buffer to base64 data URL
          const base64Data = buffer.toString('base64')
          const mimeType = response.headers.get('content-type') || 'image/jpeg'
          const dataUrl = `data:${mimeType};base64,${base64Data}`

          const uploadResult = await uploadImageAction({
            imageData: dataUrl,
            fileName: `movie-external-${Date.now()}.png`,
            folder: 'ImgPelis'
          })

          if (uploadResult.data?.success) {
            finalImageUrl = uploadResult.data.url
            finalImageFileId = uploadResult.data.fileId
            console.log('External movie image downloaded and uploaded successfully:', finalImageUrl)
          } else {
            throw new Error('Error al subir la imagen externa de la película')
          }
        } catch (error) {
          console.error('Error downloading external image:', error)
          throw new Error('Error al descargar la imagen externa')
        }
      }
    }

    // Create the movie
    const movie = await prisma.movie.create({
      data: {
        title: validatedData.title as string,
        description: validatedData.description,
        year: validatedData.year,
        imageUrl: finalImageUrl,
        imageFileId: finalImageFileId,
        links: validatedData.links,
        groupId: validatedData.groupId as string,
        publisherId: validatedData.publisherId as string,
      },
      include: {
        group: {
          select: {
            id: true,
            name: true,
          }
        }
      }
    })
    return movie
  } catch (error) {
    console.error('Error creating movie:', error)
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido al crear la película'
    console.error('Error message:', errorMessage)
    throw new Error(errorMessage)
  }
}