import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import UploadForm from '@/components/UploadForm'

export default async function UploadPage() {
  const { userId } = await auth()
  if (!userId) redirect('/')

  return (
    <main className="px-4 pb-8 max-w-lg mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/gallery" className="text-gray-400 hover:text-gray-600">←</Link>
        <h1 className="text-2xl font-bold">사진 추가</h1>
      </div>
      <UploadForm />
    </main>
  )
}
