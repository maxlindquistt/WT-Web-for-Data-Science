'use client'

import { signOut, useSession } from 'next-auth/react'
import Image from 'next/image'
import { useState } from 'react'

export default function UserMenu() {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)

  if (!session?.user) return null

  const { name, image } = session.user

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="User menu"
        aria-expanded={open}
      >
        {image ? (
          <Image
            src={image}
            alt={name ?? 'User avatar'}
            width={36}
            height={36}
            className="rounded-full"
          />
        ) : (
          <span className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white text-sm font-medium">
            {name?.[0] ?? '?'}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
          <p className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 truncate">{name}</p>
          <hr className="border-gray-200 dark:border-gray-700" />
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
