import useMagnetic from '../hooks/useMagnetic'

// Outlined pill: fills on hover, label rolls up, arrow turns. Shared by nav, hero and footer.
export default function PillButton({ href, children, arrow = '↗', strength = 0.3, className = '', ...rest }) {
  const ref = useMagnetic(strength)

  return (
    <a href={href} className={`pill ${className}`} ref={ref} {...rest}>
      <span className="pill__dot" />
      <span className="pill__label">
        <span className="pill__roll" data-text={children}>
          {children}
        </span>
      </span>
      <span className="pill__arrow">{arrow}</span>
    </a>
  )
}
