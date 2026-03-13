import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import MasonryGallery from '@/components/MasonryGallery'
import { readPhotos } from '@/lib/photos'

export default async function GalleryPage() {
  const { userId } = await auth()
  if (!userId) redirect('/')

  const photos = readPhotos()

  return (
    <main className="px-4 pb-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">우리 가족 앨범</h1>
        <Link
          href="/upload"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
        >
          + 사진 추가
        </Link>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">📷</p>
          <p className="text-xl mb-2">아직 등록된 사진이 없습니다</p>
          <Link href="/upload" className="text-blue-500 hover:underline text-sm">
            첫 번째 사진을 추가해보세요 →
          </Link>
        </div>
      ) : (
        <MasonryGallery photos={photos} />
      )}
    </main>
  )
}
