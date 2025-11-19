'use client'

import Link from 'next/link'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { useRouter } from 'next/navigation'

export function NavigationBar() {
  const router = useRouter()

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('isAuthenticated')
    }
    router.push('/login')
  }

  return (
    <div className="relative border-b">
      <div className="container flex h-16 items-center px-4 justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <span className="text-gray-400">(</span>

            {/* Jackson Etti & Edu logo - 40% smaller */}
            <img
              src="/law-firm-logo/jackson etti and edu logo.png"
              alt="Jackson Etti & Edu Logo"
              className="h-5 w-auto object-contain"
            />

            <span className="mx-2 text-gray-400">|</span>

            {/* Ecobank logo - 40% smaller */}
            <img
              src="/client-logo/Ecobank_Logo.svg.png"
              alt="Ecobank Logo"
              className="h-5 w-auto object-contain"
            />

            <span className="text-gray-400">)</span>
          </Link>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/external-counsel" className="px-4 py-2 text-sm font-medium transition-colors hover:text-gray-900">
                  Schedule of External Counsel
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  )
}