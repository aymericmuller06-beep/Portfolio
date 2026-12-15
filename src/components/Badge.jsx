import { getContrastColor } from '../utils/contrast'

export default function Badge({
  children,
  color = 'var(--palette-green-house)',
  className = '',
  as: Element = 'span',
  ...props
}) {
  const textColor = getContrastColor(color)

  return (
    <Element
      {...props}
      className={`badge ${className}`}
      style={{
        backgroundColor: color,
        color: textColor,
        ...props.style
      }}
    >
      {children}
    </Element>
  )
}
