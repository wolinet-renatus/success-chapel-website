import { ExternalLink } from 'lucide-react'

export default function VisitWebsite() {
  return (
    <a
      href="/"
      target="_blank"
      rel="noopener noreferrer"
      className="scc-visit-website"
      aria-label="Visit Website (opens in a new tab)"
      title="Visit Website (opens in a new tab)"
    >
      <ExternalLink size={16} aria-hidden="true" />
      <span>Visit Website</span>
    </a>
  )
}
