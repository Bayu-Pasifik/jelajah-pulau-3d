import { content } from './content'

/** wa.me link with the message pre-filled for the chosen package. */
export function whatsappLink(subject: string): string {
  const { whatsapp, whatsappMessage } = content.site
  const message = whatsappMessage.replace('{name}', subject)
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
}
