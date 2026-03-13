'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function UploadForm() {
  const router = useRouter()
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [previewError, setPreviewError] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    setSaving(true)
    setError(null)

    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: url.trim(), description }),
    })

    if (res.ok) {
      router.push('/gallery')
      router.refresh()
    } else {
      setError('저장에 실패했습니다. 다시 시도해주세요.')
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* URL 입력 */}
      <div>
        <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
          이미지 URL
        </label>
        <input
          type="url"
          value={url}
          onChange={e => { setUrl(e.target.value); setPreviewError(false) }}
          placeholder="https://images.unsplash.com/..."
          required
          className="w-full border border-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-zinc-900 dark:border-zinc-700"
        />
        <p className="mt-1 text-xs text-gray-400">
          Unsplash, Pexels 등 무료 이미지 사이트에서 복사한 URL을 붙여넣으세요.
        </p>
      </div>

      {/* URL 미리보기 */}
      {url && !previewError && (
        <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 flex items-center justify-center min-h-32">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="미리보기"
            className="max-h-64 object-contain"
            onError={() => setPreviewError(true)}
          />
        </div>
      )}
      {url && previewError && (
        <p className="text-sm text-red-500">이미지를 불러올 수 없습니다. URL을 확인해주세요.</p>
      )}

      {/* 설명 입력 */}
      <div>
        <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
          사진 설명 <span className="text-gray-400 font-normal">(선택사항)</span>
        </label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="이 사진에 대한 설명을 입력하세요"
          className="w-full border border-gray-300 rounded-xl p-3 resize-none h-24 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-zinc-900 dark:border-zinc-700"
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* 버튼 */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={saving || !url.trim() || previewError}
          className="flex-1 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 transition-colors"
        >
          {saving ? '저장 중...' : '저장'}
        </button>
      </div>
    </form>
  )
}
