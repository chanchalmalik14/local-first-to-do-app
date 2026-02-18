'use client'

import { useState, useCallback, useEffect } from 'react'
import { Header } from '@/components/header'
import { TaskForm } from '@/components/task-form'
import { TaskCard } from '@/components/task-card'
import { useTodos, Todo } from '@/hooks/use-todos'
import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'

export default function Home() {
  const {
    todos,
    isLoaded,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    getCompletedCount,
    getTotalCount,
  } = useTodos()

  const [editingTask, setEditingTask] = useState<Todo | null>(null)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  // Handle form submission for both add and edit
  const handleFormSubmit = useCallback(
    (title: string, description?: string, dueDate?: number) => {
      if (editingTask) {
        updateTodo(editingTask.id, { title, description, dueDate })
        setEditingTask(null)
      } else {
        addTodo(title, description, dueDate)
      }
    },
    [editingTask, addTodo, updateTodo]
  )

  const handleEdit = useCallback((task: Todo) => {
    setEditingTask(task)
  }, [])

  const handleCancelEdit = useCallback(() => {
    setEditingTask(null)
  }, [])

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const completedCount = getCompletedCount()
  const totalCount = getTotalCount()
  const hasCompletedTasks = completedCount > 0

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background">
        <Header completedCount={0} totalCount={0} />
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="animate-fade-in rounded-lg border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">Loading your tasks...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header completedCount={completedCount} totalCount={totalCount} />

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Form Section */}
          <TaskForm
            onSubmit={handleFormSubmit}
            editingTask={editingTask}
            onCancel={handleCancelEdit}
          />

          {/* Filter Buttons */}
          {totalCount > 0 && (
            <div className="flex gap-3 border-b border-border/30 pb-6 overflow-x-auto">
              <Button
                size="sm"
                onClick={() => setFilter('all')}
                className={`rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-gradient-to-r from-accent to-accent-secondary text-accent-foreground shadow-lg shadow-accent/30'
                    : 'bg-secondary/60 text-foreground hover:bg-secondary hover:shadow-md'
                }`}
              >
                📋 All ({totalCount})
              </Button>
              <Button
                size="sm"
                onClick={() => setFilter('active')}
                className={`rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap ${
                  filter === 'active'
                    ? 'bg-gradient-to-r from-accent-tertiary to-accent text-accent-foreground shadow-lg shadow-accent-tertiary/30'
                    : 'bg-secondary/60 text-foreground hover:bg-secondary hover:shadow-md'
                }`}
              >
                🔥 Active ({totalCount - completedCount})
              </Button>
              <Button
                size="sm"
                onClick={() => setFilter('completed')}
                className={`rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap ${
                  filter === 'completed'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30'
                    : 'bg-secondary/60 text-foreground hover:bg-secondary hover:shadow-md'
                }`}
              >
                ✅ Done ({completedCount})
              </Button>
            </div>
          )}

          {/* Tasks List */}
          {filteredTodos.length > 0 ? (
            <div className="space-y-3 animate-fade-in">
              {filteredTodos.map((task, index) => (
                <div key={task.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                  <TaskCard
                    task={task}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={handleEdit}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="animate-fade-in rounded-xl border-2 border-dashed border-accent/30 bg-gradient-to-br from-accent/5 via-accent-secondary/5 to-accent-tertiary/5 p-16 text-center group hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300">
              <div className="inline-block p-4 rounded-full bg-gradient-to-br from-accent/20 to-accent-secondary/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="h-10 w-10 text-accent animate-bounce-in" />
              </div>
              <p className="text-sm font-semibold bg-gradient-to-r from-accent via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
                {filter === 'completed'
                  ? '🎉 No completed tasks yet. Keep working!'
                  : filter === 'active'
                  ? '🚀 All done! Create a new task to keep going.'
                  : '📝 No tasks yet. Create one to get started!'}
              </p>
            </div>
          )}

          {/* Clear Completed Button */}
          {hasCompletedTasks && filter !== 'active' && (
            <div className="flex justify-end pt-6 border-t border-border/30 animate-slide-in-up">
              <Button
                size="sm"
                onClick={clearCompleted}
                className="text-xs font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-destructive/20 to-accent-secondary/20 text-destructive hover:from-destructive/40 hover:to-accent-secondary/40 hover:shadow-lg hover:shadow-destructive/20 transition-all duration-200 hover:scale-105 active:scale-95"
              >
                🗑️ Clear completed tasks
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
