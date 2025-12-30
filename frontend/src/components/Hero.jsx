import { Bookmark, Play } from "lucide-react";
import HeroBg from "../assets/herobg2.jpg";
import { useEffect, useState } from "react";
const Hero = () => {
  const [movie, setMovie] = useState(null);
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOTUyMmNkOTgyOTJmOGVmYTQ5OWM1Mzk3MDAzM2E2ZSIsIm5iZiI6MTc2MzI1OTU2MC41MzcsInN1YiI6IjY5MTkzNGE4YTRhMWM5NmNjODMxZDVjMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xyKZKbnNSjVhCySBz2tD5XORtf1VheJ4UoL9rYtGQqo'
  }
};
useEffect(()=>{
  fetch('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1', options)
    .then(res => res.json())
    .then(res => {
      if(res.results && res.results.length>0){
        const randomIndex = Math.floor(Math.random()*res.results.length);
        setMovie(res.results[randomIndex])
      }
    })
    .catch(err => console.error(err));

},[])
if(!movie){
  return <p>Loading...</p>
}
  return (
    <div className="text-white relative">
      <img
        src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
        alt="bg-img"
        className="w-full rounded-2xl h-120 object-center object-cover"
      />
      <div className="flex space-x-2 md:space-x-4 absolute bottom-3 left-4 md:bottom-8 md:left-10 font medium">
        <button className="flex justify-center items-center bg-white hover:bg-gray-200 text-[#e50914] py-3 px-4 rounded-full cursor-pointer text-sm md:text-base">
          <Bookmark className="mr-2 w-4 h-5 md:w-5 md:h-5" />
          Save for later
        </button>
        <button className="flex justify-center items-center bg-[#e50914]  text-white py-3 px-4 rounded-full cursor-pointer text-sm md:text-base">
          <Play className="mr-2 w-4 h-5 md:w-5 md:h-5"/>
          Watch Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
