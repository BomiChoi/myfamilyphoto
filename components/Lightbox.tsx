'use client'

import { useEffect } from 'react'
import type { Photo } from '@/lib/photos'

interface LightboxProps {
  photo: Photo
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  hasPrev: boolean
  hasNext: boolean
}

export default function Lightbox({ photo, onClose, onPrev, onNext, hasPrev, hasNext }: LightboxProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext, hasPrev, hasNext])

  return (
    <div
      className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full mx-4 flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        {/* 닫기 */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white text-3xl leading-none hover:text-gray-300"
        >
          ×
        </button>

        {/* 이미지 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt={photo.description || '가족 사진'}
          className="max-h-[80vh] max-w-full object-contain rounded-lg"
        />

        {/* 설명 */}
        {photo.description && (
          <p className="mt-3 text-white text-center text-sm px-4">{photo.description}</p>
        )}

        {/* 이전 버튼 */}
        {hasPrev && (
          <button
            onClick={onPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-white text-5xl px-3 py-6 hover:bg-white/10 rounded"
          >
            ‹
          </button>
        )}

        {/* 다음 버튼 */}
        {hasNext && (
          <button
            onClick={onNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-white text-5xl px-3 py-6 hover:bg-white/10 rounded"
          >
            ›
          </button>
        )}
      </div>
    </div>
  )
}
