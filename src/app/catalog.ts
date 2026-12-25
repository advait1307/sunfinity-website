import { blogPosts } from './data/blog'
import { podcastEpisodes } from './data/podcasts'

export const origin = 'https://sunfinity.tech'
export const services = [
  '/advanced-data-services', '/business-intelligence-and-analytics',
  '/salesforce-consulting', '/upskilling-services', '/staffing-services',
]
export interface Page {
  name: string
  title: string
  description: string
  date?: string
  post?: typeof blogPosts[number]
}

export function catalog() {
  const pages: Record<string, Page> = {}
  function add(path: string, name: string, title: string, description: string) {
    pages[path] = { name, title, description }
  }
  add('/', 'Home', 'PostgreSQL, Tableau & Salesforce Services India | Sunfinity', 'Pune-based database, analytics and Salesforce specialists. We migrate and tune PostgreSQL, build Tableau dashboards and train presales teams.')
  add('/about', 'About', 'About Sunfinity Technology Solutions, Pune', 'Meet the leadership team behind Sunfinity’s database, analytics, sales and staffing services in Pune.')
  add(services[0], 'Advanced Data Services', 'PostgreSQL & Database Services in India | Sunfinity', 'Explore PostgreSQL, MongoDB and Elastic consulting, database migration and 24x7 managed services. Ask for a free migration assessment.')
  add(services[1], 'BI & Analytics', 'Tableau Consulting & MIS Automation in India | Sunfinity', 'Build Tableau dashboards and automate recurring MIS reports. Discuss data preparation, reporting and analytics support with our team.')
  add(services[2], 'Salesforce Consulting', 'Salesforce Consulting in Pune & Mumbai | Sunfinity', 'Plan a Salesforce health check, implement Sales Cloud or Service Cloud, integrate data and train users. Talk to Sunfinity.')
  add(services[3], 'UpSkilling', 'Presales Training Programs in India | Sunfinity', 'Explore three levels of presales training with Mastering Technical Sales, from first-time solution engineers to enterprise teams.')
  add(services[4], 'Staffing', 'Presales & Database Staffing in India | Sunfinity', 'Find solution engineers, database specialists and cloud talent. Talk to Sunfinity about recruitment and contract staffing.')
  add('/partnerships', 'Partnerships', 'EDB, Yugabyte, Elastic & Cloudera Services | Sunfinity', 'Explore the database, analytics and technical sales technologies and training partners behind Sunfinity services.')
  add('/blogs', 'Blog', 'PostgreSQL performance and security blog | Sunfinity', 'Read practical guides from Sunfinity Data Engineering on slow queries, index selection and security controls for PostgreSQL.')
  add('/careers', 'Careers', 'Technology jobs and open roles | Sunfinity', 'Browse current Sunfinity job openings. Check locations, responsibilities and requirements and apply to the hiring team.')
  add('/podcasts', 'Podcast', 'Architects of the Technical Win: Presales Podcast', 'Watch conversations with sales engineers about building trust, explaining value, engaging executives and developing a presales career.')
  for (const post of blogPosts) {
    pages['/blogs/' + post.slug] = { post, name: post.title, title: post.title.split(/ — |: /)[0], description: post.excerpt, date: post.date }
  }
  pages['/blogs'].date = blogPosts.map(post => post.date).sort().pop()
  pages['/podcasts'].date = podcastEpisodes.map(episode => episode.publishedAt).filter(Boolean).sort().pop()
  return pages
}
