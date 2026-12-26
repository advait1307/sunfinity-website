/**
 * Podcast registry — order here defines listing order on /podcasts.
 *
 * To add an episode, append an object with:
 * - youtubeUrl and optional title (missing titles and images are fetched automatically)
 * - optional cover with a local SVG path and accessible title
 * - description, channel, duration, publishedAt (you provide these)
 */

export type PodcastEpisodeInput = {
  youtubeUrl: string
  title?: string
  cover?: { src: string; title: string }
  description: string
  channel?: string
  duration?: string
  publishedAt?: string
}

export const podcastEpisodes: PodcastEpisodeInput[] = [
  {
    cover: { src: '/images/podcasts/selling-value-amol-diwanji.svg', title: 'Selling Value with Amol Diwanji' },
    title: 'Value Selling - Amol Diwanji',
    youtubeUrl: 'https://www.youtube.com/watch?v=Y8MKVrMtdAA',
    description:
      'Join me and Amol, talking about this topic in the context of Presales. In this episode, we talk about what value means to different personas, how to consciously stay focused on value selling, how to transition from a tech conversation (the easy thing for an SE) to a value conversation, and many other things. AI can help you with data, but talking value is a very human thing.',
    channel: 'Sunfinity Technologies',
    duration: '46:54',
    publishedAt: '2026-11-05',
  },
  {
    cover: { src: '/images/podcasts/building-trust.svg', title: 'Building Trust with Abhishek Singh' },
    title: 'The trusted advisor - Abhishek Singh',
    youtubeUrl: 'https://www.youtube.com/watch?v=amIIrccwSRI',
    description:
      "In this episode, Abhishek discusses the core of being an SE, the evolution of the SE role, the definition of a trusted advisor, leveraging trust in different scenarios, and inculcating trust in the SE team. He emphasizes the importance of trust in customer engagements and provides insights on building and maintaining trust in various scenarios and within the SE team. The conversation delves into the nuances of building, teaching, and maintaining trust in sales, emphasizing the importance of consistent behavior and communication skills. It also explores the impact of AI on the role of SEs and the barriers to becoming a trusted advisor. The value of trust and the need for continuous learning are highlighted, providing valuable insights for SEs and sales professionals.",
    channel: 'Sunfinity Technologies',
    duration: '39:04',
    publishedAt: '2026-08-02',
  },
  {
    cover: { src: '/images/podcasts/executive-connections.svg', title: 'Executive Connections with Naresh Purohit' },
    title: 'Executive connections and the SE - Naresh Purohit',
    youtubeUrl: 'https://www.youtube.com/watch?v=F2EE7G3DXMI',
    description:
      "In this episode, we are talking about a subject which doesn't come naturally to most of the SEs... building and maintaining executive connections. Naresh brings his entire experience to life using real-world examples and personal anecdotes to share the significance of Exec connections and how it helps in technical win.",
    channel: 'Sunfinity Technologies',
    duration: '40:25',
    publishedAt: '2026-06-25',
  },
  {
    cover: { src: '/images/podcasts/evolving-se.svg', title: 'The SE Role Today with Rajesh Goel' },
    title: 'Evolution of the SE role over the years - Rajesh Goel',
    youtubeUrl: 'https://www.youtube.com/watch?v=amxVvooFQ2Y&t=25s',
    description:
      'The conversation delves into the evolution of the SE role, emphasizing the importance of soft skills and the changing landscape of the storage industry. It also explores the impact of AI on the SE role and concludes with a closing message of turning complexity into clarity.',
    channel: 'Sunfinity Technologies',
    duration: '34:42',
    publishedAt: '2026-06-03',
  },
  {
    cover: { src: '/images/podcasts/presales-careers.svg', title: 'Careers in Presales with Abhijit Potnis' },
    title: 'Episode 1 with Abhijit Potnis',
    youtubeUrl: 'https://www.youtube.com/watch?v=fbbNl1Gx9_4&t=1967s',
    description:
      'The podcast episode features Abhijit Potnis, a seasoned pre-sales leader, discussing his journey, the evolution of pre-sales, and the challenges faced in software and infrastructure pre-sales. He also shares insights on the role of SEs and the key aspects that make an SE successful. The conversation with Abhijit covers the essential qualities of a successful Associate Consultant (AC) and the importance of soft skills in pre-sales. It also delves into the impact of AI on pre-sales, the future of pre-sales roles, and the significance of customer relationships.',
    channel: 'Sunfinity Technologies',
    duration: '36:43',
    publishedAt: '2026-05-20',
  }
  
]
