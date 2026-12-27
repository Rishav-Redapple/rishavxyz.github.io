import { raw } from './jsx-runtime'

export type PageProps = {
  sitename: string
  css: string
  seo: string
  navlinks: string
  content: string
  copyright: string
}

const lightboxScript = `
  function injectDialog() {
    const blog = document.querySelector('section.blog')
    if (!blog || !blog.querySelector('img')) return

    const dlg = document.createElement('dialog')
    const img = dlg.appendChild(document.createElement('img'))
    dlg.className = 'lightbox'
    dlg.addEventListener('click', (e) => {
      if (e.target === img) {
        dlg.classList.toggle('zoomed')
        return
      }
      if (e.target === dlg) dlg.close()
    })
    dlg.addEventListener('close', () => {
      dlg.classList.remove('zoomed')
      dlg.scrollTo(0, 0)
    })
    document.body.append(dlg)

    blog.addEventListener('click', (e) => {
      const target = e.target
      if (!(target instanceof HTMLImageElement)) return
      img.src = target.currentSrc || target.src
      img.alt = target.alt
      dlg.showModal()
    })
  }
  injectDialog()
`

const resumePrintScript = `
  function setupResumePrint() {
    const path = location.pathname
    const isHome = path === '/' || path === '/index.html'

    function printResume(to) {
      const root = document.documentElement
      const prevTitle = document.title
      const pageStyle = document.createElement('style')
      pageStyle.textContent = '@page { margin: 12mm 14mm; @top-left { content: none; } @top-center { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-center { content: none; } @bottom-right { content: none; } }'

      const cleanup = () => {
        root.classList.remove('printing-resume')
        document.title = prevTitle
        pageStyle.remove()
        window.removeEventListener('afterprint', cleanup)
        if (to) location.replace(to)
      }

      document.head.append(pageStyle)
      root.classList.add('printing-resume')
      document.title = 'RishavMandal-resume'
      window.addEventListener('afterprint', cleanup)
      window.print()
    }

    document.querySelector('[data-print-resume]').addEventListener('click', (e) => {
      e.preventDefault()
      if (isHome) {
        printResume()
        return
      }
      const next = '/?print-resume&then-goto=' + encodeURIComponent(path + location.search + location.hash)
      location.assign(next)
    })

    const sp = new URLSearchParams(location.search)
    if (isHome && sp.has('print-resume')) {
      const goto = sp.get('then-goto')
      const safeReturn = goto && goto.startsWith('/') && !goto.startsWith('//') ? goto : ''
      history.replaceState(null, '', '/')
      const run = () => printResume(safeReturn)
      if (document.readyState === 'complete') run()
      else window.addEventListener('load', run, { once: true })
    }
  }
  setupResumePrint()
`

const script = [lightboxScript, resumePrintScript].join('\n\n')

export const Page = ({
  sitename,
  css,
  seo,
  navlinks,
  content,
  copyright,
}: PageProps) =>
  '<!doctype html>\n' +
  (
    <html lang="en" data-theme="light">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="light dark" />
        <meta name="darkreader-lock" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link
          rel="alternate"
          href="/rss.xml"
          type="application/rss+xml"
          title="Rishav Mandal"
        />
        <script
          data-goatcounter="https://rishavxyz.goatcounter.com/count"
          async
          src="//gc.zgo.at/count.js"
        ></script>
        {raw(css)}
        {raw(seo)}
      </head>
      <body>
        <header class="container site-header">
          <nav aria-label="Primary">
            <ul>
              <li>
                <a href="/" class="brand">
                  {sitename}
                </a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="/?print-resume" data-print-resume>
                  Resume
                </a>
              </li>
              {raw(navlinks)}
            </ul>
          </nav>
        </header>
        <hr style="margin: auto" class="container" />
        <main class="container">{raw(content)}</main>
        <hr style="margin: auto" class="container" />
        <footer class="container site-footer">
          <p>
            <a href="/" class="brand">
              {sitename}
            </a>
          </p>
          <nav aria-label="Footer">
            <ul>
              {raw(navlinks)}
              <li>
                <a href="/?print=1" data-resume-print>
                  Print my resume
                </a>
              </li>
            </ul>
          </nav>
          <p class="copy">
            <small>{raw(copyright)}</small>
          </p>
        </footer>
        <script>{raw(script)}</script>
      </body>
    </html>
  )
