"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, Film, Save, Eye, X } from 'lucide-react';
import { motion } from 'framer-motion';

// Schema de validación con Zod
const movieSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  posterUrl: z.string().url('Debe ser una URL válida').optional().or(z.literal('')),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  movieUrl: z.string().url('La URL de la película es requerida'),
  groupId: z.string().min(1, 'El ID del grupo es requerido')
});

type MovieFormData = z.infer<typeof movieSchema>;

interface MovieFormProps {
  groupId: string;
  onSuccess?: () => void;
}

const MovieForm: React.FC<MovieFormProps> = ({ groupId, onSuccess }) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue
  } = useForm<MovieFormData>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      title: '',
      posterUrl: '',
      description: '',
      movieUrl: '',
      groupId: groupId
    }
  });

  const watchedPosterUrl = watch('posterUrl');

  // Función para subir imagen a un servicio (ejemplo con FormData)
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    
    // Aquí deberías usar tu servicio de subida de imágenes
    // Por ejemplo: Cloudinary, AWS S3, etc.
    const response = await fetch('/api/upload-image', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error('Error al subir la imagen');
    }

    const data = await response.json();
    return data.url;
  };

  // Manejar subida de imagen local
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          setPreviewImage(result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      alert('Por favor selecciona una imagen JPG o PNG');
    }
  };

  // Manejar URL de imagen
  const handleUrlChange = (url: string) => {
    if (url && url.length > 0) {
      setPreviewImage(url);
    } else {
      setPreviewImage(null);
    }
  };

  // Limpiar imagen
  const clearImage = () => {
    setPreviewImage(null);
    setImageFile(null);
    setValue('posterUrl', '');
  };

  // Crear película usando la API
  const createMovie = async (data: MovieFormData) => {
    setIsSubmitting(true);
    
    try {
      let finalPosterUrl = data.posterUrl;

      // Si hay una imagen local, subirla primero
      if (imageFile) {
        try {
          finalPosterUrl = await uploadImage(imageFile);
        } catch (error) {
          console.error('Error al subir imagen:', error);
          // Continuar sin imagen si falla la subida
        }
      }

      // Crear la película
      const response = await fetch('/api/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: data.title,
          posterUrl: finalPosterUrl,
          description: data.description,
          movieUrl: data.movieUrl,
          groupId: data.groupId
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al crear la película');
      }

      // Éxito
      alert('¡Película creada exitosamente!');
      reset();
      setPreviewImage(null);
      setImageFile(null);
      
      // Callback de éxito
      onSuccess?.();

    } catch (error) {
      console.error('Error:', error);
      alert(error instanceof Error ? error.message : 'Error al crear la película');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="flex items-center mb-6">
        <Film className="h-8 w-8 text-blue-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-800">Agregar Película al Catálogo</h1>
      </div>

      <form onSubmit={handleSubmit(createMovie)} className="space-y-8">
        {/* ID del Grupo (oculto) */}
        <input type="hidden" {...register('groupId')} />

        {/* Vista Previa */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-50 p-6 rounded-lg"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Eye className="h-5 w-5 mr-2 text-blue-600" />
            Vista Previa
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subir Imagen Local (JPG, PNG)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={handleImageUpload}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {previewImage && (
                  <button
                    type="button"
                    onClick={clearImage}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL del Poster (Opcional)
              </label>
              <input
                type="url"
                {...register('posterUrl')}
                onChange={(e) => {
                  setValue('posterUrl', e.target.value);
                  handleUrlChange(e.target.value);
                }}
                placeholder="https://ejemplo.com/poster.jpg"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.posterUrl && (
                <p className="text-red-500 text-sm mt-1">{errors.posterUrl.message}</p>
              )}
            </div>
          </div>

          {/* Previsualización de la imagen */}
          {previewImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mt-6 flex justify-center"
            >
              <div className="relative">
                <img
                  src={previewImage}
                  alt="Vista previa del poster"
                  className="max-w-xs max-h-64 object-cover rounded-lg shadow-md"
                  onError={() => {
                    setPreviewImage(null);
                    alert('Error al cargar la imagen. Verifica la URL.');
                  }}
                />
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Información de la Película */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-50 p-6 rounded-lg"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Film className="h-5 w-5 mr-2 text-blue-600" />
            Información de la Película
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título de la Película *
              </label>
              <input
                type="text"
                {...register('title')}
                placeholder="Ingresa el título de la película"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL de la Película *
              </label>
              <input
                type="url"
                {...register('movieUrl')}
                placeholder="https://ejemplo.com/pelicula.mp4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.movieUrl && (
                <p className="text-red-500 text-sm mt-1">{errors.movieUrl.message}</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción *
            </label>
            <textarea
              {...register('description')}
              rows={4}
              placeholder="Describe la película, su trama, género, año, etc."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* Mostrar error del groupId si existe */}
          {errors.groupId && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 rounded-md">
              <p className="text-red-700 text-sm">{errors.groupId.message}</p>
            </div>
          )}
        </motion.div>

        {/* Botón de Envío */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-end"
        >
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Save className="h-5 w-5 mr-2" />
            {isSubmitting ? 'Creando Película...' : 'Crear Película'}
          </button>
        </motion.div>
      </form>
    </div>
  );
};

export default MovieForm;