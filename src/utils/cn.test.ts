import { describe, it, expect } from 'vitest'
import { cn } from './cn'

describe('cn utility', () => {
  it('should merge classes correctly', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('should handle conditional classes', () => {
    expect(cn('a', true && 'b', false && 'c')).toBe('a b')
  })

  it('should merge tailwind classes efficiently', () => {
    expect(cn('px-2 py-2', 'p-4')).toBe('p-4')
  })
})
