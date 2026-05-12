import { auth } from '@/lib/auth'
import LoginButton from '@/components/auth/LoginButton'
import { redirect } from 'next/navigation'

export default async function LandingPage() {
  // If already signed in, go straight to the dashboard
  const session = await auth()
  if (session?.user) {
    redirect('/dashboard')
  }

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 text-center">
      <div className="max-w-lg space-y-6">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          Movie Explorer
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Interactive visualizations and semantic search across 45 000+ movies. Sign in to get
          started.
        </p>
        <div className="flex justify-center">
          <LoginButton />
        </div>
      </div>
    </main>
  )
}
