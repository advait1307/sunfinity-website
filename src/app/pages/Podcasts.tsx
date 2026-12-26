import { motion } from 'framer-motion'
import { Mic } from 'lucide-react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import PodcastCard from '../components/PodcastCard'
import { podcastEpisodes } from '../data/podcasts'
import { extractYouTubeVideoId } from '../lib/youtube'

export default function Podcasts() {
  return (
    <div className="min-h-screen bg-[#f4f4f2]">
      <Navigation />

      <section className="relative pt-32 pb-16 md:pb-20 bg-gradient-to-br from-[#ed8416] to-[#9d5710] overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/15 border border-white/30 mb-8 mx-auto">
              <Mic className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Podcast</h1>
            <p className="text-white text-lg leading-relaxed max-w-xl mx-auto">
              Conversations on data, sales engineering, and building teams in the AI era — from{' '}
              <span className="text-white font-semibold">Architects of the Technical Win</span>.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {podcastEpisodes.map((episode, idx) => (
              <PodcastCard
                key={extractYouTubeVideoId(episode.youtubeUrl) ?? episode.youtubeUrl}
                episode={episode}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
