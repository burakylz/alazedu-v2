import fs from 'fs'
import path from 'path'

const [ust, alt] = fs.readFileSync(path.join(process.cwd(), 'app', 'partials.html'), 'utf8').split('<!--SPLIT-->')

// Menü + sayfa içeriği + alt bilgi
export default function Cerceve({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: ust }} />
      <main id="icerik" tabIndex={-1}>{children}</main>
      <div className="chrome" dangerouslySetInnerHTML={{ __html: alt }} />
    </>
  )
}
