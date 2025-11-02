import { useTransition } from "react"
import { toast } from "sonner" // o tu sistema de notificaciones

type ActionResult = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export function useFormAction() {
  const [isPending, startTransition] = useTransition()

  const executeAction = async (
    action: (formData: FormData) => Promise<ActionResult>,
    formData: FormData,
    onSuccess?: () => void
  ) => {
    startTransition(async () => {
      try {
        const result = await action(formData)
        
        if (result.success) {
          toast.success(result.message)
          onSuccess?.()
        } else {
          toast.error(result.message)
        }
      } catch (error) {
        toast.error("Error inesperado")
        console.error("Action error:", error)
      }
    })
  }

  return { isPending, executeAction }
}