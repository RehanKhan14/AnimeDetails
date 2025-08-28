import React from 'react'

const AnimeCard = ({ anime }) => {
  const image_url = anime.images.jpg.image_url

  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden w-64 transform hover:scale-105 transition duration-300">
      <img
        src={image_url ? image_url : './no_movie.png'}
        alt={anime.title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-white truncate">{anime.title}</h3>
        <div className="flex items-center mt-2 space-x-2">
          <img src="star.svg" alt="star" className="w-5 h-5" />
          <p className="text-yellow-400 font-semibold">{anime.score || "N/A"}</p>
        </div>
        <h4 className="text-sm text-gray-300 mt-2">
          Rating: <span className="font-medium text-white">{anime.rating || "N/A"}</span>
        </h4>
      </div>
    </div>
  )
}

export default AnimeCard
