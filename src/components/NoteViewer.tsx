'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Calendar, User, Edit, Share2, Trash2, ArrowLeft } from 'lucide-react'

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

interface NoteViewerProps {
  note: Note | null
  onBack: () => void
  onEdit: (note: Note) => void
  onDelete: (noteId: string) => void
  onShare: (note: Note) => void
  isOwner: boolean
}

export function NoteViewer({ 
  note, 
  onBack, 
  onEdit, 
  onDelete, 
  onShare, 
  isOwner 
}: NoteViewerProps) {
  if (!note) {
    return null
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatContent = (content: string) => {
    return content.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        <br />
      </span>
    ))
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Notes
        </Button>
      </div>

      <Card className="w-full">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-3xl font-bold mb-2">
                {note.title}
              </CardTitle>
              <CardDescription className="text-lg">
                {note.content.length > 100 
                  ? `${note.content.substring(0, 100)}...` 
                  : note.content
                }
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 ml-4">
              {note.isPublic && (
                <Badge variant="secondary">Public</Badge>
              )}
              {isOwner && (
                <Badge variant="outline">Owner</Badge>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Metadata */}
          <div className="flex items-center gap-6 text-sm text-gray-600 border-b pb-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="font-medium">Author:</span>
              {note.author.username}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span className="font-medium">Created:</span>
              {formatDate(note.createdAt)}
            </div>
            {note.updatedAt !== note.createdAt && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="font-medium">Updated:</span>
                {formatDate(note.updatedAt)}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
              {formatContent(note.content)}
            </div>
          </div>

          {/* Actions */}
          {isOwner && (
            <>
              <Separator />
              <div className="flex gap-3 justify-end">
                <Button
                  variant="outline"
                  onClick={() => onShare(note)}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onEdit(note)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onDelete(note.id)}
                  className="text-red-600 hover:text-red-700 hover:border-red-700"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
