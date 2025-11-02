"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  debounceMs?: number
  className?: string
}

export const SearchInput = ({
  placeholder = "Buscar...",
  value: externalValue,
  onChange,
  debounceMs = 500,
  className = ""
}: SearchInputProps) => {
  const [internalValue, setInternalValue] = useState(externalValue || "")

  // Update internal value when external value changes
  useEffect(() => {
    if (externalValue !== undefined) {
      setInternalValue(externalValue)
    }
  }, [externalValue])

  // Debounce the search
  useEffect(() => {
    const handler = setTimeout(() => {
      if (onChange && internalValue !== externalValue) {
        onChange(internalValue)
      }
    }, debounceMs)

    return () => clearTimeout(handler)
  }, [internalValue, onChange, debounceMs, externalValue])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value)
  }

  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
      <Input
        type="text"
        placeholder={placeholder}
        value={internalValue}
        onChange={handleChange}
        className="pl-10"
      />
    </div>
  )
}