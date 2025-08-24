'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Edit, Share2, Eye, Trash2, Calendar, User } from 'lucide-react'

interface Note {
  id: string
  title: string
  content: string
  isPublic: boolean
  createdAt: string
  updatedAt: string
  author: {
    username: string
  }
}

interface NoteListProps {
  refreshTrigger: number
  onNoteSelected: (note: Note) => void
  onEditNote: (note: Note) => void
}

export function NoteList({ refreshTrigger, onNoteSelected, onEditNote }: NoteListProps) {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  
  const { token, user } = useAuth()

  const fetchNotes = useCallback(async () => {
    if (!token) return

    try {
      setIsLoading(true)
      const response = await fetch('/api/notes', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setNotes(data.notes)
      } else {
        setError('Failed to fetch notes')
      }
    } catch {
      setError('An error occurred while fetching notes')
    } finally {
      setIsLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchNotes()
  }, [refreshTrigger, token, fetchNotes])

  const handleDeleteNote = async (noteId: string) => {
    if (!confirm('Are you sure you want to delete this note?')) return

    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        fetchNotes()
      } else {
        setError('Failed to delete note')
      }
    } catch {
      setError('An error occurred while deleting the note')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const truncateContent = (content: string, maxLength: number = 100) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + '...'
  }

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading notes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error}</p>
        <Button onClick={fetchNotes} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">No notes yet. Create your first note!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Notes</h2>
      {notes.map((note) => (
        <Card key={note.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg">{note.title}</CardTitle>
                <CardDescription className="mt-2">
                  {truncateContent(note.content)}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2 ml-4">
                {note.isPublic && (
                  <Badge variant="secondary">Public</Badge>
                )}
                {note.author.username === user?.username && (
                  <Badge variant="outline">Owner</Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {note.author.username}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(note.updatedAt)}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNoteSelected(note)}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                
                {note.author.username === user?.username && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEditNote(note)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {/* TODO: Implement share functionality */}}
                    >
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteNote(note.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
