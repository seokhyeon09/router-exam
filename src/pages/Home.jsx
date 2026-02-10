import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

const Home = () => {
  return (
    <section>
      <div className="inner">

        <h2>Home</h2>
        <Swiper
          pagination={true} navigation={true} autoplay={true}
          modules={[Navigation, Pagination, Autoplay]} className="mySwiper">
          <SwiperSlide>Slide 1</SwiperSlide>
          <SwiperSlide>Slide 2</SwiperSlide>
          <SwiperSlide>Slide 3</SwiperSlide>
        </Swiper>
      </div>
    </section>
  )
}

export default Home