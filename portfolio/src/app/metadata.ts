import type { Metadata } from 'next'

export const siteUrl = 'https://shrish-07.vercel.app'
export const siteName = 'Shrish Mudumby Venugopal'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = title === siteName ? siteName : `${title} · ${siteName}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      title: shareTitle,
      description,
      url: path,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: siteName }],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: ['/opengraph-image'] },
  }
}
