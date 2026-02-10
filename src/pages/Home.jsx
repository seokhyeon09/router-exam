import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import "./styles/Home.css"
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { homeSlides } from '../data/homeSlider.js'

const Home = () => {
  return (
    <section className='home'>
      <div className="inner">

        <h2>Home</h2>
        <Swiper
          loop={true}
          pagination={true} navigation={true} 
          // autoplay={true}
          modules={[Navigation, Pagination, Autoplay]}
          className="home-slider">
          {homeSlides.map(({ id, title, img, subtitle }) => (
            <SwiperSlide key={id} style={{ backgroundImage: `url(${img})` }}>
              <div className="txt-wrap">
                <h4>{title}</h4>
                <p>{subtitle}</p>
              </div>
            </SwiperSlide>

          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Home