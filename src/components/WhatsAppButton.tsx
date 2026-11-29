import { content } from '../data/content'
import { whatsappLink } from '../data/whatsapp'
import './whatsapp-button.css'

export function WhatsAppButton({ subject }: { subject: string }) {
  const { ui } = content

  return (
    <a
      className="button button-whatsapp"
      href={whatsappLink(subject)}
      target="_blank"
      rel="noreferrer"
      aria-label={`${ui.order}: ${subject}`}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.6.7.7-2.5-.3-.4A8 8 0 1 1 12 20Zm-3-12c-.3 0-.7.2-1 .6-.4.5-.7 1.200-.5 2.100.5 2.100 2.900 4.800 5.600 5.600 1.300.4 2.400 0 2.900-.9.2-.4.200-.9 0-1l-2-1c-.3-.100-.5 0-.7.300l-.7.800c-1.400-.6-2.500-1.700-3.200-3l.6-.8c.200-.200.200-.400.100-.7L9.600 8.300C9.500 8.100 9.300 8 9 8Z" />
      </svg>
      {ui.order}
    </a>
  )
}
