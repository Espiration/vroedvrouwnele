// src/utils/meta.js
export function updateMeta(title, description) {
  document.title = title ? `${title} | Vroedvrouw Nele` : 'Vroedvrouw Nele'
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc && description) {
    metaDesc.setAttribute('content', description)
  }
}
