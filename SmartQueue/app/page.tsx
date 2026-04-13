'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BarChart3, Zap, Users, Clock, TrendingDown, Shield } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <BarChart3 className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Queue Management</span>
            </div>
            <div className="flex gap-3">
              <Link href="/login">
                <Button variant="ghost" className="text-foreground">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Register
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Decorative elements */}
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 blur-3xl"></div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              The Future of Queue Management
            </span>

            <h1 className="mt-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Smarter Queues.{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Faster Service.
              </span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground">
              Real-time queue management with AI-powered wait-time predictions. Delight your customers with shorter wait times and better service.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/register/admin">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Register as Admin
                </Button>
              </Link>
              <Link href="/register/user">
                <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-muted">
                  Register as User
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Features Built for Enterprise
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to manage queues efficiently and delight your customers
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Clock,
                title: 'Real-Time Updates',
                description: 'Live queue status updates with accurate wait time predictions',
              },
              {
                icon: Users,
                title: 'Multi-Queue Support',
                description: 'Manage multiple queues simultaneously across different departments',
              },
              {
                icon: TrendingDown,
                title: 'Smart Routing',
                description: 'AI-powered routing to optimize service delivery and reduce wait times',
              },
              {
                icon: BarChart3,
                title: 'Advanced Analytics',
                description: 'Comprehensive insights on queue performance and peak hours',
              },
              {
                icon: Zap,
                title: 'Priority Handling',
                description: 'Support for emergency and priority queues with flexible rules',
              },
              {
                icon: Shield,
                title: 'Enterprise Security',
                description: 'Bank-grade security with role-based access control and audit logs',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-3 text-muted-foreground">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Ready to Transform Your Queue?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join hundreds of enterprises already using our queue management system
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/register/admin">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started Free
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-muted">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Queue Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
