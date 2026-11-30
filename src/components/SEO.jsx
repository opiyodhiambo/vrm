import { useEffect } from 'react'

// Same idea as the Wise Waste SEO component, without react-helmet: each page declares its own
// title, description and canonical URL and this writes them into <head> (Google renders JS).
export const SITE_URL = 'https://vrmengineeringsolutions.co.ke'
const DEFAULT_IMAGE = '/images/logo.png'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function SEO({ title, description, canonical = '/', image = DEFAULT_IMAGE, noindex = false }) {
  useEffect(() => {
    const url = `${SITE_URL}${canonical === '/' ? '' : canonical}`
    const img = image.startsWith('http') ? image : `${SITE_URL}${image}`
    document.title = title
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setLink('canonical', url)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'VRM Engineering Solutions Ltd')
    setMeta('property', 'og:image', img)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
  }, [title, description, canonical, image, noindex])
  return null
}
