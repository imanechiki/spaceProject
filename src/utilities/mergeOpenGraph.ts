import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'spaceProject',
  images: [
    {
      url: `${getServerSideURL()}/Yellow_Lambo.png`,
    },
  ],
  siteName: 'spaceProject',
  title: 'spaceProject',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
