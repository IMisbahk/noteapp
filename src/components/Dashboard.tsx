'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { CreateNote } from './CreateNote'
import { NoteList } from './NoteList'
import { NoteEditor } from './NoteEditor'
import { NoteViewer } from './NoteViewer'
import { LogOut, Plus, List } from 'lucide-react'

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

type ViewMode = 'list' | 'create' | 'edit' | 'view'

export function Dashboard() {
  const { user, logout } = useAuth()
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleNoteCreated = () => {
    setViewMode('list')
    setRefreshTrigger(prev => prev + 1)
  }

  const handleNoteSelected = (note: Note) => {
    setSelectedNote(note)
    setViewMode('view')
  }

  const handleEditNote = (note: Note) => {
    setEditingNote(note)
    setViewMode('edit')
  }

  const handleNoteSaved = () => {
    setViewMode('list')
    setEditingNote(null)
    setRefreshTrigger(prev => prev + 1)
  }

  const handleEditCancel = () => {
    setViewMode('list')
    setEditingNote(null)
  }

  const handleBackToList = () => {
    setViewMode('list')
    setSelectedNote(null)
    setEditingNote(null)
  }

  const handleDeleteNote = async (noteId: string) => {
    if (confirm('Are you sure you want to delete this note?')) {
      try {
        const response = await fetch(`/api/notes/${noteId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        })

        if (response.ok) {
          setViewMode('list')
          setSelectedNote(null)
          setRefreshTrigger(prev => prev + 1)
        }
      } catch (error) {
        console.error('Failed to delete note:', error)
      }
    }
  }

  const handleShareNote = (note: Note) => {
    // TODO: Implement share functionality
    console.log('Share note:', note)
  }

  const isOwner = (note: Note) => {
    return note.author.username === user?.username
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Note Taking App</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Welcome,</span>
                <span className="font-medium">{user?.username}</span>
              </div>
              <Button
                variant="outline"
                onClick={logout}
                size="sm"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              onClick={() => setViewMode('list')}
              className="flex items-center gap-2"
            >
              <List className="h-4 w-4" />
              My Notes
            </Button>
            <Button
              variant={viewMode === 'create' ? 'default' : 'ghost'}
              onClick={() => setViewMode('create')}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Create Note
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'list' && (
          <NoteList
            refreshTrigger={refreshTrigger}
            onNoteSelected={handleNoteSelected}
            onEditNote={handleEditNote}
          />
        )}

        {viewMode === 'create' && (
          <CreateNote onNoteCreated={handleNoteCreated} />
        )}

        {viewMode === 'edit' && editingNote && (
          <NoteEditor
            note={editingNote}
            onSave={handleNoteSaved}
            onCancel={handleEditCancel}
          />
        )}

        {viewMode === 'view' && selectedNote && (
          <NoteViewer
            note={selectedNote}
            onBack={handleBackToList}
            onEdit={handleEditNote}
            onDelete={handleDeleteNote}
            onShare={handleShareNote}
            isOwner={isOwner(selectedNote)}
          />
        )}
      </main>
    </div>
  )
}
