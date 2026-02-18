'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  completedCount: number
  totalCount: number
}

export function Header({ completedCount, totalCount }: HeaderProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-10 border-b border-border/30 bg-gradient-to-br from-background via-background to-secondary/20 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 shadow-lg shadow-accent/5 animate-slide-in-down">
      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-accent via-accent-secondary to-accent-tertiary bg-clip-text text-transparent animate-fade-in">
              ✨ My Tasks
            </h1>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary animate-pulse-ring"></div>
              <p className="text-sm font-medium text-muted-foreground">
                <span className="text-accent font-semibold">{completedCount}</span> of <span className="text-accent font-semibold">{totalCount}</span> completed
              </p>
            </div>
          </div>

          <div>
            {mounted && (
              <Button
                size="icon"
                onClick={toggleTheme}
                className="h-10 w-10 rounded-full bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-accent hover:from-accent/40 hover:to-accent-secondary/40 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 hover:scale-110 active:scale-95"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5 animate-spin-slow" />
                ) : (
                  <Moon className="h-5 w-5 animate-float" />
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
