import images from '../data/images.json'

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { src: string, priority?: boolean }

export default function SiteImage({ src, priority, ...props }: Props) {
  const image = images[src as keyof typeof images] ?? { src }
  const hint = priority ? { fetchpriority: 'high' } : {}
  return <img loading={priority ? 'eager' : 'lazy'} {...hint} {...image} {...props} />
}
