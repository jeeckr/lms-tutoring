import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

const breakpoints = (desktopSlides) => ({
  640: { slidesPerView: 1, spaceBetween: 5 },
  768: { slidesPerView: 2, spaceBetween: 10 },
  1024: { slidesPerView: desktopSlides, spaceBetween: 20 },
})

// Titled, auto-playing carousel used for the landing page sections. `renderSlide(item)` draws one slide.
export default function PreviewCarousel({ title, items, renderSlide, desktopSlides = 4 }) {
  return (
    <section className="w-full overflow-hidden font-inter p-4">
      <div className="w-full max-w-screen-xl mx-auto">
        <p className="text-zinc-400">{title}</p>
        <div className="w-full py-5">
          <Swiper
            modules={[Autoplay]}
            loop
            initialSlide={1}
            autoplay={{ delay: 1000, disableOnInteraction: false, pauseOnMouseEnter: false }}
            breakpoints={breakpoints(desktopSlides)}
          >
            {items.map((item) => (
              <SwiperSlide key={item.id}>{renderSlide(item)}</SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
