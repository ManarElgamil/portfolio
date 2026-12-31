import type { CSSProperties } from 'react'
import { desk } from '@/data/desk'

export default function Desk() {
  return (
    <>
      {desk.map(({ name, turn, viewBox, wide, phone, art }) => (
        <div
          key={name}
          className="ob"
          data-lenis-prevent-touch
          role="button"
          tabIndex={0}
          aria-label={name}
          data-r={turn}
          style={
            {
              '--w': wide[0],
              '--x': wide[1],
              '--y': wide[2],
              '--mw': phone[0],
              '--mx': phone[1],
              '--my': phone[2],
            } as CSSProperties
          }
        >
          {/* our own drawings from src/data/desk.ts, never anything a visitor typed */}
          <svg viewBox={viewBox} dangerouslySetInnerHTML={{ __html: art }} />
          <b>{name}</b>
        </div>
      ))}
    </>
  )
}
