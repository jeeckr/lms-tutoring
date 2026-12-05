import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import Icon from '@/components/ui/Icon.jsx'

const breakpoints = (desktopSlides) => ({
  640: { slidesPerView: 1.3, spaceBetween: 12 },
  768: { slidesPerView: 2, spaceBetween: 16 },
  1024: { slidesPerView: desktopSlides, spaceBetween: 20 },
})

function ArrowButton({ direction, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous' : 'Next'}
      className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full border border-zinc-600 text-white cursor-pointer transition hover:bg-white hover:text-black active:scale-95"
    >
      <Icon icon={direction === 'prev' ? 'solar:alt-arrow-left-linear' : 'solar:alt-arrow-right-linear'} width={20} />
    </button>
  )
}

// Titled carousel used for the landing page sections. `renderSlide(item)` draws one slide.
export default function PreviewCarousel({ title, items, renderSlide, desktopSlides = 4 }) {
  const swiperRef = useRef(null)
  return (
    <section className="w-full overflow-hidden font-inter px-4 py-8 md:py-10">
      <div className="w-full max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between">
          <p className="text-zinc-400">{title}</p>
          <div className="flex gap-2">
            <ArrowButton direction="prev" onClick={() => swiperRef.current?.slidePrev()} />
            <ArrowButton direction="next" onClick={() => swiperRef.current?.slideNext()} />
          </div>
        </div>
        <div className="w-full py-5">
          <Swiper
            modules={[Autoplay]}
            onSwiper={(s) => { swiperRef.current = s }}
            loop
            grabCursor
            slidesPerView={1.15}
            spaceBetween={12}
            autoplay={{ delay: 3500, disableOnInteraction: true, pauseOnMouseEnter: true }}
            breakpoints={breakpoints(desktopSlides)}
          >
            {items.map((item) => (
              <SwiperSlide key={item.id} className="h-auto!">{renderSlide(item)}</SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
