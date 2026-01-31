'use client'

import { useState } from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, ExternalLink, Trash2, Eye, MousePointer } from 'lucide-react'
import toast from 'react-hot-toast'
import Image from 'next/image'

interface SocialCardItemProps {
  card: {
    id: string
    title: string
    description: string | null
    imageUrl: string
    targetUrl: string
    slug: string
    views: number
    clicks: number
  }
  onDelete: (cardId: string) => void
}

export default function SocialCardItem({ card, onDelete }: SocialCardItemProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const shareUrl = `${window.location.origin}/${card.slug}`

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl)
    toast.success('Link copied to clipboard!')
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this card?')) {
      return
    }

    setIsDeleting(true)

    try {
      const response = await fetch(`/api/cards/${card.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete card')
      }

      toast.success('Card deleted successfully!')
      onDelete(card.id)
    } catch (error) {
      toast.error('Failed to delete card')
      setIsDeleting(false)
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gray-100">
        <Image
          src={card.imageUrl}
          alt={card.title}
          fill
          className="object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-1 truncate">{card.title}</h3>
        {card.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{card.description}</p>
        )}
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{card.views}</span>
          </div>
          <div className="flex items-center gap-1">
            <MousePointer className="w-4 h-4" />
            <span>{card.clicks}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={handleCopy}>
          <Copy className="w-4 h-4 mr-1" />
          Copy Link
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(shareUrl, '_blank')}
        >
          <ExternalLink className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
