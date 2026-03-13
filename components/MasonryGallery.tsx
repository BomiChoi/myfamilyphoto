'use client'

import { useState } from 'react'
import Lightbox from './Lightbox'
import type { Photo } from '@/lib/photos'

export default function MasonryGallery({ photos }: { photos: Photo[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  return (
    <>
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-2">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="break-inside-avoid mb-2 cursor-pointer overflow-hidden rounded-lg group"
            onClick={() => setSelectedIndex(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.url}
              alt={photo.description || '가족 사진'}
              className="w-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <Lightbox
          photo={photos[selectedIndex]}
          onClose={() => setSelectedIndex(null)}
          onPrev={() => setSelectedIndex(prev => (prev !== null ? Math.max(0, prev - 1) : null))}
          onNext={() => setSelectedIndex(prev => (prev !== null ? Math.min(photos.length - 1, prev + 1) : null))}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < photos.length - 1}
        />
      )}
    </>
  )
}
