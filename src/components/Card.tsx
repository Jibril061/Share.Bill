import React from 'react'

export type CardVariant = 'default' | 'elevated' | 'navy' | 'emerald'

export interface CardProps {
  id?: string
  title?: React.ReactNode
  subtitle?: React.ReactNode
  stepBadge?: React.ReactNode
  children: React.ReactNode
  className?: string
  variant?: CardVariant
  as?: 'section' | 'article' | 'div'
  headerAction?: React.ReactNode
}

export const Card: React.FC<CardProps> = ({
  id,
  title,
  subtitle,
  stepBadge,
  children,
  className = '',
  variant = 'default',
  as: Component = 'section',
  headerAction,
}) => {
  const hasHeader = Boolean(title || subtitle || headerAction || stepBadge)
  const variantClass = variant !== 'default' ? `card-${variant}` : ''

  return (
    <Component
      id={id}
      className={['card', variantClass, className].filter(Boolean).join(' ')}
    >
      {hasHeader && (
        <header className="card-header">
          <div className="card-title-group">
            {stepBadge && <div className="card-step-badge">{stepBadge}</div>}
            {title &&
              (typeof title === 'string' ? (
                <h2 className="card-title">{title}</h2>
              ) : (
                title
              ))}
            {subtitle &&
              (typeof subtitle === 'string' ? (
                <p className="card-subtitle">{subtitle}</p>
              ) : (
                subtitle
              ))}
          </div>
          {headerAction && <div className="card-action">{headerAction}</div>}
        </header>
      )}
      <div className="card-body">{children}</div>
    </Component>
  )
}

export default Card
