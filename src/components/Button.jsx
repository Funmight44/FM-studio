import { NavLink } from 'react-router-dom'

export default function Button({
  to,
  variant = 'dark',
  type,
  children,
  className = '',
  ...props
}) {
  const classes =
    `${variant === 'text' ? 'text-link' : `button button-${variant}`} ${className}`.trim()
  if (to)
    return (
      <NavLink to={to} className={classes} {...props}>
        {children}
      </NavLink>
    )
  return (
    <button type={type || 'button'} className={classes} {...props}>
      {children}
    </button>
  )
}
