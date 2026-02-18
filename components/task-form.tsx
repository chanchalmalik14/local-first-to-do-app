'use client'

import { useState, useEffect } from 'react'
import { Todo } from '@/hooks/use-todos'
import { Button } from '@/components/ui/button'
import { X, Plus } from 'lucide-react'

interface TaskFormProps {
  onSubmit: (title: string, description?: string, dueDate?: number) => void
  editingTask?: Todo | null
  onCancel?: () => void
}

export function TaskForm({ onSubmit, editingTask, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description || '')
      setDueDate(editingTask.dueDate ? new Date(editingTask.dueDate).toISOString().split('T')[0] : '')
      setIsOpen(true)
    }
  }, [editingTask])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    const dueDateMs = dueDate ? new Date(dueDate).getTime() : undefined
    onSubmit(title.trim(), description.trim() || undefined, dueDateMs)

    setTitle('')
    setDescription('')
    setDueDate('')
    setIsOpen(false)
  }

  const handleCancel = () => {
    setTitle('')
    setDescription('')
    setDueDate('')
    setIsOpen(false)
    onCancel?.()
  }

  if (!isOpen && !editingTask) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full animate-fade-in rounded-xl border-2 border-dashed border-accent/30 bg-gradient-to-r from-accent/5 via-accent-secondary/5 to-accent-tertiary/5 p-4 transition-all duration-300 hover:border-accent hover:bg-gradient-to-r hover:from-accent/15 hover:via-accent-secondary/15 hover:to-accent-tertiary/15 hover:shadow-lg hover:shadow-accent/10 group"
      >
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-accent group-hover:text-accent transition-all duration-300">
          <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
          Add a new task
        </div>
      </button>
    )
  }

  return (
    <div className="animate-slide-in-up">
      <form onSubmit={handleSubmit} className="rounded-xl border border-border/50 bg-gradient-to-br from-card via-card to-secondary/30 p-6 shadow-xl shadow-accent/5 backdrop-blur-sm">
        <div className="space-y-4">
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title..."
              className="w-full rounded-lg border border-border bg-gradient-to-r from-background to-secondary px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/50 focus:shadow-lg focus:shadow-accent/20"
              autoFocus
            />
          </div>

          <div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add description (optional)..."
              className="h-24 w-full resize-none rounded-lg border border-border bg-gradient-to-r from-background to-secondary px-4 py-3 text-xs outline-none transition-all placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/50 focus:shadow-lg focus:shadow-accent/20"
            />
          </div>

          <div>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border border-border bg-gradient-to-r from-background to-secondary px-4 py-3 text-xs outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/50 focus:shadow-lg focus:shadow-accent/20"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-border/30">
            <Button
              type="button"
              size="sm"
              onClick={handleCancel}
              className="rounded-lg px-4 py-2 bg-secondary/50 text-foreground hover:bg-secondary hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={!title.trim()}
              className="rounded-lg px-6 py-2 bg-gradient-to-r from-accent to-accent-secondary text-accent-foreground font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 disabled:hover:scale-100"
            >
              {editingTask ? '✏️ Update' : '➕ Add'} Task
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
