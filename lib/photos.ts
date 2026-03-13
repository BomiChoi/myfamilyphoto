import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'

export interface Photo {
  id: string
  url: string
  description: string
  createdAt: number
}

const DATA_DIR = join(process.cwd(), 'data')
const DATA_FILE = join(DATA_DIR, 'photos.json')

export function readPhotos(): Photo[] {
  if (!existsSync(DATA_FILE)) return []
  return JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
}

export function addPhoto(photo: Photo): void {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true })
  const photos = readPhotos()
  photos.unshift(photo)
  writeFileSync(DATA_FILE, JSON.stringify(photos, null, 2))
}
