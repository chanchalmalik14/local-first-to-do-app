'use client'

import { Todo } from '@/hooks/use-todos'
import { Check, Trash2, Edit2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'

interface TaskCardProps {
  task: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (task: Todo) => void
}

export function TaskCard({ task, onToggle, onDelete, onEdit }: TaskCardProps) {
  return (
    <div
      className={`group animate-fade-in rounded-xl border transition-all duration-300 p-4 ${
        task.completed
          ? 'border-border/50 bg-gradient-to-r from-secondary/40 to-background'
          : 'border-border bg-gradient-to-br from-card to-secondary/20 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border-2 font-bold transition-all duration-300 hover:scale-110 active:scale-95 ${
            task.completed
              ? 'border-transparent bg-gradient-to-r from-accent to-accent-secondary text-accent-foreground shadow-lg shadow-accent/30'
              : 'border-border bg-gradient-to-br from-secondary to-background hover:border-accent hover:shadow-md hover:shadow-accent/20'
          }`}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed && <Check className="h-4 w-4 animate-scale-in" />}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-sm font-semibold transition-all duration-200 ${
              task.completed
                ? 'text-muted-foreground/70 line-through'
                : 'text-foreground bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent'
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className={`mt-2 text-xs transition-all duration-200 line-clamp-2 ${
              task.completed
                ? 'text-muted-foreground/50'
                : 'text-muted-foreground/70'
            }`}>
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {task.dueDate && (
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                task.completed
                  ? 'bg-secondary/30 text-muted-foreground/60'
                  : 'bg-gradient-to-r from-accent-tertiary/20 to-accent-secondary/20 text-accent-tertiary'
              }`}>
                📅 {format(new Date(task.dueDate), 'MMM d, yyyy')}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <Button
            size="sm"
            className="h-8 w-8 rounded-lg p-0 bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-accent hover:from-accent/40 hover:to-accent-secondary/40 hover:shadow-md hover:shadow-accent/20 transition-all duration-200 hover:scale-110 active:scale-95"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            className="h-8 w-8 rounded-lg p-0 bg-gradient-to-br from-destructive/20 to-accent-secondary/20 text-destructive hover:from-destructive/40 hover:to-accent-secondary/40 hover:shadow-md hover:shadow-destructive/20 transition-all duration-200 hover:scale-110 active:scale-95"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
