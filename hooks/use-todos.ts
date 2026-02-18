"use client"

import { useEffect, useState } from "react"

export type Todo = {
  id: string
  title: string
  description?: string
  completed: boolean
  dueDate?: number
}

const STORAGE_KEY = "todos"

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) setTodos(JSON.parse(stored))
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, isLoaded])

  const addTodo = (title: string, description?: string, dueDate?: number) => {
    setTodos(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        description,
        completed: false,
        dueDate
      }
    ])
  }

  const updateTodo = (id: string, data: Partial<Todo>) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, ...data } : t)))
  }

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  const getCompletedCount = () => todos.filter(t => t.completed).length
  const getTotalCount = () => todos.length

  return {
    todos,
    isLoaded,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    getCompletedCount,
    getTotalCount
  }
}
