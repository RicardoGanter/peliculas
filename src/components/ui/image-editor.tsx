'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import AvatarEditor from 'react-avatar-editor'
import { Upload, X, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from './button'
import { Card } from './card'

interface ImageEditorProps {
  onSave: (imageData: string) => void
  onCancel: () => void
}

export function ImageEditor({ onSave, onCancel }: ImageEditorProps) {
  const [image, setImage] = useState<string | File>('')
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0.5, y: 0.5 })
  const [isDragOver, setIsDragOver] = useState(false)
  const editorRef = useRef<AvatarEditor>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Generate preview whenever image, scale, or position changes
  useEffect(() => {
    if (image && editorRef.current) {
      const timer = setTimeout(() => {
        generatePreview()
      }, 300) // Debounce to avoid too many updates

      return () => clearTimeout(timer)
    }
  }, [image, scale, position.x, position.y])

  const handleFileSelect = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      setImage(file)
      setScale(1)
      setPosition({ x: 0.5, y: 0.5 })
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }, [handleFileSelect])

  const handleSave = () => {
    if (editorRef.current && image) {
      const canvas = editorRef.current.getImageScaledToCanvas()
      canvas.toBlob((blob: Blob | null) => {
        if (blob) {
          const reader = new FileReader()
          reader.onload = () => {
            onSave(reader.result as string)
          }
          reader.readAsDataURL(blob)
        }
      }, 'image/png', 0.9)
    }
  }

  // Generate local preview (data URL) for editing
  const generatePreview = () => {
    console.log('generatePreview called')
    if (editorRef.current && image) {
      console.log('Getting canvas from editor')
      const canvas = editorRef.current.getImageScaledToCanvas()
      canvas.toBlob((blob: Blob | null) => {
        if (blob) {
          console.log('Blob created, generating data URL preview')
          const reader = new FileReader()
          reader.onload = () => {
            console.log('Preview data URL generated:', reader.result?.toString().substring(0, 50) + '...')
            onSave(reader.result as string) // This is just preview, not saved yet
          }
          reader.readAsDataURL(blob)
        } else {
          console.log('No blob created')
        }
      }, 'image/png', 0.9)
    } else {
      console.log('No editor ref or image:', { hasRef: !!editorRef.current, hasImage: !!image })
    }
  }

  // Upload final image to ImageKit (called when saving)
  const uploadToImageKit = async (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (editorRef.current && image) {
        console.log('Uploading final image to ImageKit')
        const canvas = editorRef.current.getImageScaledToCanvas()
        canvas.toBlob(async (blob: Blob | null) => {
          if (blob) {
            const formData = new FormData()
            formData.append('file', blob, 'profile-image.png')

            try {
              const response = await fetch('/api/upload-image', {
                method: 'POST',
                body: formData,
              })

              const result = await response.json()

              if (result.success) {
                console.log('Image uploaded to ImageKit:', result.url)
                resolve(result.url)
              } else {
                console.error('Upload failed:', result.error)
                reject(new Error(result.error || 'Upload failed'))
              }
            } catch (error) {
              console.error('Upload error:', error)
              reject(error)
            }
          } else {
            reject(new Error('No blob created'))
          }
        }, 'image/png', 0.9)
      } else {
        reject(new Error('No editor or image'))
      }
    })
  }

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 3))
  }

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.5))
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      {!image ? (
        <Card
          className={`border-2 border-dashed transition-colors cursor-pointer ${
            isDragOver
              ? 'border-primary bg-primary/5'
              : 'border-muted-foreground/25 hover:border-primary/50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <Upload className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Subir imagen</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Arrastra una imagen aquí o haz clic para seleccionar
            </p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG, SVG, WebP hasta 10MB
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {/* Editor */}
          <div className="flex justify-center">
            <div className="relative">
              <AvatarEditor
                ref={editorRef}
                image={image}
                width={250}
                height={250}
                border={30}
                borderRadius={125}
                color={[0, 0, 0, 0.8]}
                scale={scale}
                position={position}
                onPositionChange={setPosition}
                rotate={0}
                className="border rounded-lg shadow-lg"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute -top-2 -right-2 w-8 h-8 rounded-full"
                onClick={() => setImage('')}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Zoom Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={handleZoomOut}
                disabled={scale <= 0.5}
              >
                <ZoomOut className="w-4 h-4" />
              </Button>

              <div className="flex items-center gap-2 min-w-[200px]">
                <span className="text-sm text-muted-foreground">Zoom:</span>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={scale}
                  onChange={(e) => setScale(parseFloat(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm font-medium">{scale.toFixed(1)}x</span>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={handleZoomIn}
                disabled={scale >= 3}
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>

            {/* Instructions */}
            <div className="text-center text-sm text-muted-foreground">
              <p>Arrastra la imagen para reposicionarla dentro del círculo</p>
              <p className="text-xs mt-1">Haz clic en Guardar para aplicar los cambios</p>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}