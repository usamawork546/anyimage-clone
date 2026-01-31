import { prisma } from '@/lib/prisma'
import { redirect, notFound } from 'next/navigation'
import { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = await prisma.socialCard.findUnique({
    where: { slug: params.slug }
  })

  if (!card) {
    return {
      title: 'Card Not Found',
    }
  }

  return {
    title: card.title,
    description: card.description || 'Click to view',
    openGraph: {
      title: card.title,
      description: card.description || 'Click to view',
      images: [
        {
          url: card.imageUrl,
          width: 1200,
          height: 630,
          alt: card.title,
        }
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: card.title,
      description: card.description || 'Click to view',
      images: [card.imageUrl],
    },
  }
}

export default async function SocialCardPage({ params }: Props) {
  const card = await prisma.socialCard.findUnique({
    where: { slug: params.slug }
  })

  if (!card) {
    notFound()
  }

  // Increment views
  await prisma.socialCard.update({
    where: { id: card.id },
    data: { views: { increment: 1 } }
  })

  // Client-side redirect with click tracking
  return (
    <html>
      <head>
        <meta httpEquiv="refresh" content="0;url={card.targetUrl}" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              fetch('/api/track/${card.slug}', { method: 'POST' });
              window.location.href = '${card.targetUrl}';
            `
          }}
        />
      </head>
      <body>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h1>Redirecting...</h1>
            <p>If you are not redirected automatically, <a href={card.targetUrl}>click here</a>.</p>
          </div>
        </div>
      </body>
    </html>
  )
}
