import AuthNav from '@/components/auth/AuthNav.jsx'
import AuthFooter from '@/components/auth/AuthFooter.jsx'
import Hero from '@/components/auth/landing/Hero.jsx'
import PreviewCarousel from '@/components/auth/landing/PreviewCarousel.jsx'
import ClassCard from '@/components/auth/landing/ClassCard.jsx'
import NewsCard from '@/components/auth/landing/NewsCard.jsx'
import TrialBanner from '@/components/auth/landing/TrialBanner.jsx'
import { classPreviews, landingNavLinks, newsItems, quickStudy } from '@/data/auth.js'

const renderClass = (item) => <ClassCard {...item} />

const renderNews = (item) => <NewsCard {...item} />

export default function LandingPage() {
  return (
    <div className="bg-black text-white">
      <AuthNav links={landingNavLinks} />
      <Hero />
      <PreviewCarousel title="Class Previews" items={classPreviews} renderSlide={renderClass} />
      <PreviewCarousel title="Quick Study" items={quickStudy} renderSlide={renderClass} />
      <PreviewCarousel title="News & Update" items={newsItems} renderSlide={renderNews} desktopSlides={3} />
      <TrialBanner />
      <AuthFooter />
    </div>
  )
}
