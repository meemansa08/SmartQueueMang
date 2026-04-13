'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BarChart3 } from 'lucide-react'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center px-4">
      {/* Decorative elements */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 blur-3xl"></div>

      <div className="relative w-full max-w-2xl">
        {/* Back button */}
        <Link
          href="/"
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to Home
        </Link>

        <Card className="border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 p-8 shadow-xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <BarChart3 className="h-7 w-7 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Choose Your Role</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Get started with our queue management platform
            </p>
          </div>

          {/* Role Selection */}
          <div className="grid gap-4 sm:grid-cols-2 mb-8">
            {[
              {
                role: 'Admin',
                href: '/register/admin',
                description: 'Manage queues, monitor analytics, and control service operations',
                icon: '👨‍💼',
              },
              {
                role: 'Customer',
                href: '/register/user',
                description: 'Join queues, track your position, and get real-time updates',
                icon: '👥',
              },
            ].map((option) => (
              <Link key={option.role} href={option.href}>
                <div className="relative group cursor-pointer">
                  <Card className="border-border bg-muted/50 hover:bg-muted/80 hover:border-primary/50 p-6 h-full transition-all duration-200 hover:shadow-lg">
                    <div className="text-4xl mb-3">{option.icon}</div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {option.role}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {option.description}
                    </p>
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="sm"
                    >
                      Register as {option.role}
                    </Button>
                  </Card>
                </div>
              </Link>
            ))}
          </div>

          {/* Login link */}
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
