'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { AlertCircle, Trash2, Phone, Clock, Users, Check } from 'lucide-react'

interface Token {
  id: number
  number: string
  name: string
  queue: string
  status: 'waiting' | 'serving' | 'completed'
  time: string
}

const queues = [
  { id: 1, name: 'General', color: 'from-blue-500 to-indigo-600', count: 8 },
  { id: 2, name: 'Priority', color: 'from-yellow-500 to-orange-600', count: 2 },
  { id: 3, name: 'Emergency', color: 'from-red-500 to-rose-600', count: 1 },
]

const mockTokens: Token[] = [
  { id: 1, number: 'A1001', name: 'John Smith', queue: 'General', status: 'serving', time: '2 mins' },
  { id: 2, number: 'A1002', name: 'Sarah Johnson', queue: 'General', status: 'waiting', time: '8 mins' },
  { id: 3, number: 'P2001', name: 'Mike Chen', queue: 'Priority', status: 'waiting', time: '3 mins' },
  { id: 4, number: 'E3001', name: 'Emergency Case', queue: 'Emergency', status: 'serving', time: 'In Progress' },
  { id: 5, number: 'A1003', name: 'Emma Davis', queue: 'General', status: 'waiting', time: '15 mins' },
  { id: 6, number: 'P2002', name: 'Alex Brown', queue: 'Priority', status: 'waiting', time: '8 mins' },
]

export default function AdminDashboard() {
  const [tokens, setTokens] = useState(mockTokens)
  const [currentServing, setCurrentServing] = useState<string>('E3001')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'serving':
        return 'bg-blue-100 text-blue-800'
      case 'waiting':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleCallNext = (queueId: number) => {
    const queueTokens = tokens.filter((t) => t.queue === queues.find((q) => q.id === queueId)?.name)
    const nextToken = queueTokens.find((t) => t.status === 'waiting')
    if (nextToken) {
      setTokens(tokens.map((t) => (t.id === nextToken.id ? { ...t, status: 'serving' } : t)))
      setCurrentServing(nextToken.number)
    }
  }

  const handleCompleteToken = (tokenId: number) => {
    setTokens(tokens.map((t) => (t.id === tokenId ? { ...t, status: 'completed' } : t)))
  }

  const handleRemoveToken = (tokenId: number) => {
    setTokens(tokens.filter((t) => t.id !== tokenId))
  }

  const calculateStats = () => {
    const total = tokens.length
    const serving = tokens.filter((t) => t.status === 'serving').length
    const waiting = tokens.filter((t) => t.status === 'waiting').length
    return { total, serving, waiting }
  }

  const stats = calculateStats()

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64">
        {/* Top Navigation */}
        <div className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">Queue Management & Operations</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">Admin User</p>
                <p className="text-xs text-muted-foreground">Manager</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="overflow-auto h-[calc(100vh-73px)]">
          <div className="max-w-7xl mx-auto p-8 space-y-8">
            {/* Overview Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border bg-card p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Tokens</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stats.total}</p>
                  </div>
                  <Users className="h-5 w-5 text-primary" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Currently Serving</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stats.serving}</p>
                  </div>
                  <Check className="h-5 w-5 text-blue-500" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Waiting</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stats.waiting}</p>
                  </div>
                  <Clock className="h-5 w-5 text-yellow-500" />
                </div>
              </Card>

              <Card className="border-border bg-card p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Wait Time</p>
                    <p className="text-3xl font-bold text-foreground mt-2">12 min</p>
                  </div>
                  <Phone className="h-5 w-5 text-green-500" />
                </div>
              </Card>
            </div>

            {/* Queue Sections */}
            <div className="grid gap-6 lg:grid-cols-3">
              {queues.map((queue) => (
                <Card key={queue.id} className="border-border bg-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{queue.name}</h3>
                      <p className="text-sm text-muted-foreground">{queue.count} in queue</p>
                    </div>
                    <Badge className={`bg-gradient-to-r ${queue.color}`}>
                      {queue.count}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground mb-1">Current Serving</p>
                      <p className="text-lg font-bold text-foreground">{currentServing}</p>
                    </div>

                    <Button
                      onClick={() => handleCallNext(queue.id)}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="sm"
                    >
                      Call Next Token
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Tokens Table */}
            <Card className="border-border bg-card p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">All Tokens</h2>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="text-foreground font-semibold">Token</TableHead>
                      <TableHead className="text-foreground font-semibold">Name</TableHead>
                      <TableHead className="text-foreground font-semibold">Queue</TableHead>
                      <TableHead className="text-foreground font-semibold">Status</TableHead>
                      <TableHead className="text-foreground font-semibold">Time</TableHead>
                      <TableHead className="text-foreground font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tokens.map((token) => (
                      <TableRow key={token.id} className="border-border hover:bg-muted/50">
                        <TableCell className="font-semibold text-foreground">{token.number}</TableCell>
                        <TableCell className="text-foreground">{token.name}</TableCell>
                        <TableCell className="text-foreground">{token.queue}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(token.status)}>
                            {token.status.charAt(0).toUpperCase() + token.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{token.time}</TableCell>
                        <TableCell className="space-x-2">
                          {token.status === 'serving' && (
                            <Button
                              onClick={() => handleCompleteToken(token.id)}
                              size="sm"
                              variant="outline"
                              className="border-green-500 text-green-600 hover:bg-green-50"
                            >
                              Complete
                            </Button>
                          )}
                          <Button
                            onClick={() => handleRemoveToken(token.id)}
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
