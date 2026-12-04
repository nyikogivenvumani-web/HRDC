import { Link } from 'react-router-dom'

// Renders a router <Link> for pages in this site, or a normal <a> for live-site / external URLs.
export default function SmartLink({ item, className, onClick, children }) {
  if (item.to) {
    return (
      <Link to={item.to} className={className} onClick={onClick}>
        {children ?? item.label}
      </Link>
    )
  }
  return (
    <a href={item.href} className={className} onClick={onClick} target="_blank" rel="noreferrer">
      {children ?? item.label}
    </a>
  )
}
