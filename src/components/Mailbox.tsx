export default function Mailbox({ side, front }: { side: string; front: string }) {
  return (
    <div className="box">
      <svg viewBox="0 0 160 112">
        <path d="M34 8H124A28 28 0 0 1 152 36V104H34Z" fill={side} />
        <path d="M34 8H124A28 28 0 0 1 152 36V42H50Z" fill="#fff" opacity=".18" />
        <path d="M34 97H152V104H34Z" fill="#3a1720" opacity=".12" />
        <path d="M6 104V36A28 28 0 0 1 62 36V104Z" fill={front} />
        <path d="M12 99V36A22 22 0 0 1 56 36V99Z" fill="#5a2a3a" />
        <g className="door">
          <path d="M6 104V36A28 28 0 0 1 62 36V104Z" fill={front} />
          <path d="M12 98V36A22 22 0 0 1 56 36V98Z" fill="none" stroke={side} strokeWidth="2.500" />
          <rect x="28" y="28" width="12" height="6" rx="3" fill="#7a1c38" />
        </g>
        <g className="flag">
          <path d="M101 52V6Q101 3 104 3H128Q131 3 131 6V19Q131 22 128 22H107V52Z" fill="#7a1c38" />
        </g>
        <circle cx="104" cy="51" r="5.500" fill="#fff3e2" />
      </svg>
    </div>
  )
}
