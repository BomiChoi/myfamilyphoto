import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { addPhoto } from '@/lib/photos'
import { randomUUID } from 'crypto'

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { url, description } = await request.json()

  if (!url) return NextResponse.json({ error: 'No URL provided' }, { status: 400 })

  addPhoto({
    id: randomUUID(),
    url,
    description: description ?? '',
    createdAt: Date.now(),
  })

  return NextResponse.json({ success: true })
}
