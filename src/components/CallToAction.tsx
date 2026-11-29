import { content } from '../data/content'
import { WhatsAppButton } from './WhatsAppButton'
import './call-to-action.css'

export function CallToAction() {
  const { ui } = content

  return (
    <div className="card cta">
      <h2>{ui.ctaTitle}</h2>
      <p>{ui.ctaText}</p>
      <WhatsAppButton subject={ui.ctaSubject} />
    </div>
  )
}
