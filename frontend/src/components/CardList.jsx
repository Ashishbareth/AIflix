import CardImg from "../assets/Cardimg.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useEffect, useState } from "react";

const CardList = ({title,category}) => {
  const [data, setData] = useState([]);
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOTUyMmNkOTgyOTJmOGVmYTQ5OWM1Mzk3MDAzM2E2ZSIsIm5iZiI6MTc2MzI1OTU2MC41MzcsInN1YiI6IjY5MTkzNGE4YTRhMWM5NmNjODMxZDVjMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xyKZKbnNSjVhCySBz2tD5XORtf1VheJ4UoL9rYtGQqo'
  }
};

useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setData(res.results))
  .catch(err => console.error(err));
},[])
  
  return (
    <div className="text-white md:px-4">
      <h2 className="pt-10 pb-5 text-lg font-medium">{title}</h2>
      <Swiper slidesPerView={"auto"} spaceBetween={10} className="mySwiper">

      {data.map((item, index) => (
        <SwiperSlide key={index} className="max-w-72">
          <img src={`https://image.tmdb.org/t/p/w500/${item.backdrop_path}`} alt="" className="h-44 w-full object-center object-cover" />
          <p className="text-center pt-2 ">{item.original_title}</p>
        </SwiperSlide>
      ))}
      </Swiper>
    </div>
  );
};

export default CardList;
