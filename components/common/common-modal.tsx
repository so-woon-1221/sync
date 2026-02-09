"use client"

import { useEffect } from "react"
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export type ModalType = "error" | "success" | "info" | "warning"

interface CommonModalProps {
  isOpen: boolean
  onClose: () => void
  type?: ModalType
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void
  showCancel?: boolean
}

const modalConfig = {
  error: {
    icon: AlertCircle,
    iconClass: "text-red-500",
    bgClass: "bg-red-500/10",
    borderClass: "border-red-500/20",
  },
  success: {
    icon: CheckCircle,
    iconClass: "text-emerald-500",
    bgClass: "bg-emerald-500/10",
    borderClass: "border-emerald-500/20",
  },
  info: {
    icon: Info,
    iconClass: "text-blue-500",
    bgClass: "bg-blue-500/10",
    borderClass: "border-blue-500/20",
  },
  warning: {
    icon: AlertTriangle,
    iconClass: "text-amber-500",
    bgClass: "bg-amber-500/10",
    borderClass: "border-amber-500/20",
  },
}

export function CommonModal({
  isOpen,
  onClose,
  type = "info",
  title,
  message,
  confirmText = "확인",
  cancelText = "취소",
  onConfirm,
  showCancel = false,
}: CommonModalProps) {
  const config = modalConfig[type]
  const Icon = config.icon

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          "relative z-10 w-full max-w-md mx-4 p-6 rounded-xl border bg-card shadow-2xl",
          "animate-in fade-in-0 zoom-in-95 duration-200"
        )}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center mb-4 border",
            config.bgClass,
            config.borderClass
          )}
        >
          <Icon className={cn("w-7 h-7", config.iconClass)} />
        </div>

        {/* Content */}
        <h2 className="text-xl font-semibold text-foreground mb-2">{title}</h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">{message}</p>

        {/* Actions */}
        <div className="flex gap-3">
          {showCancel && (
            <Button
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={onClose}
            >
              {cancelText}
            </Button>
          )}
          <Button
            className={cn(
              "flex-1",
              type === "error" && "bg-red-500 hover:bg-red-600",
              type === "success" && "bg-emerald-500 hover:bg-emerald-600",
              type === "warning" && "bg-amber-500 hover:bg-amber-600"
            )}
            onClick={() => {
              onConfirm?.()
              onClose()
            }}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  )
}
