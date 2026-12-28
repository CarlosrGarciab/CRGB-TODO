import { api } from './client'

export const getTasks = () =>
  api.get('/tasks').then((r) => r.data)

export const createTask = (task) =>
  api.post('/tasks', { ...task, id: Date.now(), done: false })
    .then((r) => r.data)

export const updateTask = (id, changes) =>
  api.patch(`/tasks/${id}`, changes).then((r) => r.data)

export const deleteTask = (id) =>
  api.delete(`/tasks/${id}`)