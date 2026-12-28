import { api } from './client'

export const getUsers = () =>
    api.get('/users').then((r) => r.data)

export const createUser = (user) =>
    api.post('/users', {id: Date.now(), ...user}).then((r) => r.data)