import { access, readdir, readFile } from 'node:fs/promises'

const siteUrl = 'https://rodrigovieira.vercel.app/'
const indexHtml = await readFile(
  new URL('../index.html', import.meta.url),
  'utf8',
)
const robots = await readFile(
  new URL('../public/robots.txt', import.meta.url),
  'utf8',
)
const sitemap = await readFile(
  new URL('../public/sitemap.xml', import.meta.url),
  'utf8',
)
const sourceDirectory = new URL('../src/', import.meta.url)

const requiredIndexContent = [
  '<html lang="pt-BR">',
  '<title>Rodrigo Vieira Lima | Desenvolvedor Frontend Sênior</title>',
  'name="description"',
  'name="robots"',
  'rel="canonical"',
  `href="${siteUrl}"`,
  'property="og:title"',
  'property="og:description"',
  'property="og:image"',
  'property="og:url"',
  `content="${siteUrl}"`,
  `content="${siteUrl}favicon.png"`,
  'name="twitter:card"',
  'type="application/ld+json"',
  '"@type": "Person"',
]

const missingContent = requiredIndexContent.filter(
  (content) => !indexHtml.includes(content),
)

if (missingContent.length > 0) {
  throw new Error(`SEO incompleto em index.html: ${missingContent.join(', ')}`)
}

const metaTags = indexHtml.match(/<meta\b[^>]*>/g) ?? []
const getMetaContent = (name) => {
  const tag = metaTags.find(
    (tag) =>
      tag.includes(`name="${name}"`) || tag.includes(`property="${name}"`),
  )
  return tag?.match(/content="([^"]*)"/)?.[1]?.trim()
}

for (const name of ['description', 'og:description', 'twitter:description']) {
  if (!getMetaContent(name)) {
    throw new Error(`Descrição ausente ou vazia: ${name}.`)
  }
}
if (
  getMetaContent('og:description') !== getMetaContent('twitter:description')
) {
  throw new Error(
    'As descrições de compartilhamento devem apresentar o mesmo perfil.',
  )
}

if (indexHtml.includes('noindex')) {
  throw new Error('index.html bloqueia a indexação da página pública.')
}

const structuredDataMatch = indexHtml.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
)

if (!structuredDataMatch) {
  throw new Error('JSON-LD não encontrado em index.html.')
}

const structuredData = JSON.parse(structuredDataMatch[1])

if (
  structuredData.url !== siteUrl ||
  !structuredData['@id']?.startsWith(siteUrl)
) {
  throw new Error('JSON-LD não usa a URL canônica atual.')
}

if (!robots.includes(`Sitemap: ${siteUrl}sitemap.xml`)) {
  throw new Error('robots.txt não referencia o sitemap da URL canônica.')
}

if (!robots.includes('Allow: /') || robots.includes('Disallow: /')) {
  throw new Error('robots.txt bloqueia a página pública.')
}

if (!sitemap.includes(`<loc>${siteUrl}</loc>`)) {
  throw new Error('sitemap.xml não contém a URL canônica.')
}

await Promise.all([access(new URL('../public/favicon.png', import.meta.url))])

const sourceFiles = await readdir(sourceDirectory, { recursive: true })
const sourceMarkup = await Promise.all(
  sourceFiles
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => readFile(new URL(file, sourceDirectory), 'utf8')),
)
const h1Count = sourceMarkup.reduce(
  (count, content) => count + (content.match(/<h1[\s>]/g)?.length ?? 0),
  0,
)

if (h1Count !== 1) {
  throw new Error(
    `A aplicação deve conter exatamente um h1; encontrados: ${h1Count}.`,
  )
}

console.log('SEO técnico validado.')
