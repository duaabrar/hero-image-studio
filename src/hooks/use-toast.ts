// src/hooks/use-toast.ts
import { useState, useEffect } from "react"

export interface ToastProps {
  id?: string
  title?: string
  description?: string
  variant?: "default" | "destructive"
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const toast = ({ title, description, variant = "default" }: ToastProps) => {
    const id = Math.random().toString(36).substring(2, 9)
   
    console.log(`[Toast ${variant}]: ${title} - ${description}`)
    
   
    alert(`${title}\n${description}`) 
  }

  return { toast, toasts }
}