import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { SignInButton } from '@clerk/nextjs'

export default async function Home() {
  const { userId } = await auth()
  if (userId) redirect('/gallery')

  return (
    <main className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <p className="text-6xl mb-6">📸</p>
      <h1 className="text-4xl font-bold mb-4">나의 가족 이야기</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm text-lg leading-relaxed">
        소중한 가족의 순간들을 안전하게 보관하고 공유하세요.
        <br />
        로그인한 가족만 볼 수 있는 나만의 사진첩입니다.
      </p>
      <SignInButton mode="modal">
        <button className="bg-blue-500 text-white px-8 py-3 rounded-xl text-base font-medium hover:bg-blue-600 transition-colors">
          로그인하여 시작하기
        </button>
      </SignInButton>
    </main>
  )
}
