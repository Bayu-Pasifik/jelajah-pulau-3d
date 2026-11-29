import { content } from '../data/content'
import './demo-notice.css'

/** Warns visitors that the data is sample data. An empty text in the content file hides it. */
export function DemoNotice() {
  const { demoNotice } = content.ui
  if (!demoNotice) return null

  return <p className="demo-notice">{demoNotice}</p>
}
