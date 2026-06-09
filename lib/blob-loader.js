
export default function blobLoader({ src, width, quality }) {
  if (src.includes('.blob.vercel-storage.com')) {
    return src
  }

  if (src.endsWith('.svg')) {
    return src
  }

  
  if (src.startsWith('/')) {
    return src
  }

  
  return src
}
