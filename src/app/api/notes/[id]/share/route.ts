import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

// Helper function to get user from token
async function getUserFromToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  
  const token = authHeader.substring(7)
  return verifyToken(token)
}

// POST - Share a note with another user
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromToken(request)
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { username } = await request.json()

    if (!username) {
      return NextResponse.json(
        { error: 'Username is required' },
        { status: 400 }
      )
    }

    const { id } = await params
    // Check if user owns the note
    const note = await prisma.note.findFirst({
      where: {
        id,
        authorId: user.userId
      }
    })

    if (!note) {
      return NextResponse.json(
        { error: 'Note not found or access denied' },
        { status: 404 }
      )
    }

    // Find the user to share with
    const targetUser = await prisma.user.findUnique({
      where: { username }
    })

    if (!targetUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    if (targetUser.id === user.userId) {
      return NextResponse.json(
        { error: 'Cannot share note with yourself' },
        { status: 400 }
      )
    }

    // Check if already shared
    const existingShare = await prisma.sharedNote.findUnique({
      where: {
        noteId_userId: {
          noteId: id,
          userId: targetUser.id
        }
      }
    })

    if (existingShare) {
      return NextResponse.json(
        { error: 'Note is already shared with this user' },
        { status: 400 }
      )
    }

    // Create share
    await prisma.sharedNote.create({
      data: {
        noteId: id,
        userId: targetUser.id
      }
    })

    return NextResponse.json({
      message: `Note shared successfully with ${username}`
    })
  } catch (error) {
    console.error('Share note error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE - Remove sharing with a user
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromToken(request)
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { username } = await request.json()

    if (!username) {
      return NextResponse.json(
        { error: 'Username is required' },
        { status: 400 }
      )
    }

    const { id } = await params
    // Check if user owns the note
    const note = await prisma.note.findFirst({
      where: {
        id,
        authorId: user.userId
      }
    })

    if (!note) {
      return NextResponse.json(
        { error: 'Note not found or access denied' },
        { status: 404 }
      )
    }

    // Find the user to unshare with
    const targetUser = await prisma.user.findUnique({
      where: { username }
    })

    if (!targetUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Remove share
    await prisma.sharedNote.deleteMany({
      where: {
        noteId: id,
        userId: targetUser.id
      }
    })

    return NextResponse.json({
      message: `Note unshared successfully with ${username}`
    })
  } catch (error) {
    console.error('Unshare note error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
