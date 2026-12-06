import type { ReactNode } from 'react'

export function CornerFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`corner-frame ${className}`}><i /><b /><span>{children}</span></div>
}
