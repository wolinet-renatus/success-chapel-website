import type { Access } from 'payload'

type RoleUser = {
  role?: 'admin' | 'editor' | 'author' | null
} | null

const getRole = (user: unknown): string | undefined => {
  return (user as RoleUser)?.role ?? undefined
}

export const isAdmin: Access = ({ req: { user } }) => {
  return getRole(user) === 'admin'
}

export const isEditorOrAdmin: Access = ({ req: { user } }) => {
  const role = getRole(user)
  return role === 'admin' || role === 'editor'
}

export const isStaff: Access = ({ req: { user } }) => {
  const role = getRole(user)
  return role === 'admin' || role === 'editor' || role === 'author'
}
