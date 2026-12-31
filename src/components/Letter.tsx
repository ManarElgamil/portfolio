import { email } from '@/data/content'

export default function Letter() {
  return (
    <div className="post">
      <form id="note" noValidate data-to={email}>
        <p>
          Hi Manar, I&apos;m{' '}
          <input name="name" autoComplete="name" placeholder="your name" aria-label="Your name" maxLength={100} required />
        </p>
        <textarea
          name="message"
          rows={3}
          maxLength={5000}
          placeholder="What drives you?"
          aria-label="What drives you?"
          required
          data-lenis-prevent
        ></textarea>
        <p>
          Write back to me at{' '}
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="your email"
            aria-label="Your email"
            pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
            maxLength={200}
            required
          />
        </p>
        {/* Only bots fill this one in. */}
        <input id="fold" name="fold" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p id="oops" role="alert"></p>
        <button id="send">Send it</button>
      </form>
      <svg id="letter" viewBox="0 0 310 200" aria-hidden="true">
        <rect width="310" height="200" rx="9" fill="#f8d9c9" />
        <path d="M4 197L128 98M306 197L182 98" stroke="#e2ad97" strokeWidth="2" />
        <path d="M4 0H306Q312 0 307 6L168 119Q155 129 142 119L3 6Q-2 0 4 0Z" fill="#efb9a4" />
        <g className="wax">
          <circle cx="155" cy="114" r="29" fill="#7a1c38" />
          <path
            transform="translate(137 95) scale(1.5)"
            d="M12 3c2 2 3 4 3.200 6 1.800-.8 3-2.200 4-4 1.200 8.500-1 14.500-7.200 14.500S3.600 13.500 4.800 5c1 1.800 2.200 3.200 4 4C9 7 10 5 12 3Z"
            fill="#fff8ee"
          />
        </g>
      </svg>
      <div id="sent" tabIndex={-1} role="status">
        <h3>On its way.</h3>
        <p>Thank you. I&apos;ll write back to you.</p>
        <div>
          <a className="btn" id="again" href={`mailto:${email}`}>
            Open my email app
          </a>
          <button type="button" id="another">
            Write another
          </button>
        </div>
      </div>
    </div>
  )
}
