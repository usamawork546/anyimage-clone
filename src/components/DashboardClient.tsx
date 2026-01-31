'use client'

import { useState } from 'react'
import { signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import CreateCardModal from '@/components/CreateCardModal'
import SocialCardItem from '@/components/SocialCardItem'
import { LogOut, Plus } from 'lucide-react'

interface SocialCard {
  id: string
  title: string
  description: string | null
  imageUrl: string
  targetUrl: string
  slug: string
  views: number
  clicks: number
  createdAt: Date
}

interface DashboardClientProps {
  initialCards: SocialCard[]
  user: {
    name?: string | null
    email?: string | null
  }
}

export default function DashboardClient({ initialCards, user }: DashboardClientProps) {
  const [cards, setCards] = useState<SocialCard[]>(initialCards)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const handleCardCreated = (newCard: SocialCard) => {
    setCards([newCard, ...cards])
  }

  const handleCardDeleted = (cardId: string) => {
    setCards(cards.filter(card => card.id !== cardId))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">AnyImage</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {user.name}</span>
            <Button variant="ghost" size="sm" onClick={() => signOut()}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">My Social Cards</h2>
            <p className="text-gray-600 mt-1">Manage your clickable image links</p>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)} size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Create New Card
          </Button>
        </div>

        {cards.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">🖼️</div>
              <h3 className="text-xl font-semibold mb-2">No cards yet</h3>
              <p className="text-gray-600 mb-6">
                Create your first social card to get started
              </p>
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Card
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <SocialCardItem
                key={card.id}
                card={card}
                onDelete={handleCardDeleted}
              />
            ))}
          </div>
        )}
      </main>

      <CreateCardModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCardCreated={handleCardCreated}
      />
    </div>
  )
}
