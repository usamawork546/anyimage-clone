import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateSlug } from '@/lib/utils'
import sharp from 'sharp'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { title, description, targetUrl, image } = body

    if (!title || !targetUrl || !image) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate unique slug
    let slug = generateSlug()
    let existingCard = await prisma.socialCard.findUnique({
      where: { slug }
    })

    while (existingCard) {
      slug = generateSlug()
      existingCard = await prisma.socialCard.findUnique({
        where: { slug }
      })
    }

    // Process image - convert base64 to optimized format
    const base64Data = image.replace(/^data:image\/\w+;base64,/, '')
    const buffer = Buffer.from(base64Data, 'base64')

    // Optimize image with sharp
    const optimizedBuffer = await sharp(buffer)
      .resize(1200, 630, { fit: 'cover' })
      .jpeg({ quality: 85 })
      .toBuffer()

    const optimizedBase64 = `data:image/jpeg;base64,${optimizedBuffer.toString('base64')}`

    // Create social card
    const card = await prisma.socialCard.create({
      data: {
        title,
        description: description || null,
        targetUrl,
        imageUrl: optimizedBase64,
        slug,
        userId: session.user.id,
      }
    })

    return NextResponse.json({ card })
  } catch (error) {
    console.error('Card creation error:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
