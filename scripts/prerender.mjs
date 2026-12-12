import { readFile, writeFile } from 'node:fs/promises'
import { render, resume } from '../dist/server/entry-server.js'

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const { url, title, description, ogImage } = resume.site
const image = new URL(ogImage, url).href
const schema = {
  '@context': 'https://schema.org', '@type': 'Person', name: resume.person.name,
  url, jobTitle: resume.person.role, email: resume.person.email,
  sameAs: [resume.links.linkedin, resume.links.github],
}
let html = await readFile('dist/index.html', 'utf8')
html = html.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(description)}" />`)
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
html = html.replace('</head>', `
    <link rel="canonical" href="${escape(url)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${escape(url)}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:image" content="${escape(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:alt" content="${escape(resume.person.name)} — Developer" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(title)}" />
    <meta name="twitter:description" content="${escape(description)}" />
    <meta name="twitter:image" content="${escape(image)}" />
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
    <noscript><style>#root [style] { opacity: 1 !important; transform: none !important; } .skip-link { transform: translateY(-180%); }</style></noscript>
  </head>`)
await writeFile('dist/index.html', html)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', url).href}\n`)
await writeFile('dist/site.webmanifest', JSON.stringify({
  name: resume.person.name, short_name: resume.person.shortName,
  start_url: '/', display: 'standalone', background_color: '#080b0f', theme_color: '#080b0f',
  icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
}))
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`)
console.log('Prerendered portfolio HTML, social metadata, Person schema, sitemap and robots.txt.')
