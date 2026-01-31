import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await prisma.socialCard.update({
      where: { slug: params.slug },
      data: { clicks: { increment: 1 } }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Click tracking error:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
