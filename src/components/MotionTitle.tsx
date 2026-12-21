import type { ReactNode } from 'react'

export default function MotionTitle({ as: Heading = 'h2', children, id }: {
  as?: 'h1' | 'h2'
  children: ReactNode
  id?: string
}) {
  return (
    <Heading className="motion-title" data-motion-title id={id}>
      <span className="title-line">{children}</span>
    </Heading>
  )
}
