import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";
import Load from "../components/Load"; // adjust the path if Load is in a different folder

const AnimePage = () => {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
        const data = await response.json();
        setAnime(data.data);
      } catch (error) {
        console.error("Error fetching anime details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimeDetails();
  }, [id]);

  if (loading) return <Load />;
  if (!anime) return <p className="text-red-500">Anime not found.</p>;

  return (
    <main
      className="min-h-screen w-full p-6 mt-0 text-white justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >

      <div className="bg-black/70 p-6 rounded-2xl shadow-lg inline-block">
        <h1 className="text-3xl font-bold mb-4">{anime.title}</h1>

        <img
          src={anime.images.jpg.large_image_url}
          alt={anime.title}
          className="rounded-lg shadow-lg mb-4 max-w-xs mx-auto"
        />

        <p className="italic text-gray-400 mb-2">{anime.title_japanese}</p>

        <div className="flex items-center mt-2 space-x-2 justify-center p-2">
          <img src="/star.svg" alt="star" className="w-5 h-5" />
          <p className="text-yellow-400 font-semibold">{anime.score || "N/A"}</p>
        </div>

        <p className='m-2'><span className="font-semibold">Rating:</span> {anime.rating || "N/A"}</p>
        <p className='m-2'><span className="font-semibold">Episodes:</span> {anime.episodes || "N/A"}</p>
        <p className='m-2'><span className="font-semibold">Status:</span> {anime.status}</p>

        <div className="mt-2">
          <p className="font-semibold">Producers:</p>
          <ul className="list-disc list-inside text-gray-300">
            {anime.producers?.length > 0 ? (
              anime.producers.map((prod) => (
                <li key={prod.mal_id}>
                  <a href={prod.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    {prod.name}
                  </a>
                </li>
              ))
            ) : (
              <li>N/A</li>
            )}
          </ul>
        </div>

        <div className="mt-2">
          <p className="font-semibold">Studios:</p>
          <ul className="list-disc list-inside text-gray-300">
            {anime.studios?.length > 0 ? (
              anime.studios.map((studio) => (
                <li key={studio.mal_id}>
                  <a href={studio.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    {studio.name}
                  </a>
                </li>
              ))
            ) : (
              <li>N/A</li>
            )}
          </ul>
        </div>

        <div className="mt-2">
          <p className="font-semibold">Genres:</p>
          <ul className="flex flex-wrap gap-2 justify-center m-2">
            {anime.genres?.map((genre) => (
              <li
                key={genre.mal_id}
                className="bg-purple-700 text-white px-3 py-1 rounded-full text-sm"
              >
                {genre.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-2">
          <p className="font-semibold">Themes:</p>
          <ul className="flex flex-wrap gap-2 justify-center m-2">
            {anime.themes?.map((theme) => (
              <li
                key={theme.mal_id}
                className="bg-indigo-700 text-white px-3 py-1 rounded-full text-sm"
              >
                {theme.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <p className="font-semibold text-lg mb-2">Synopsis</p>
          <p className="text-gray-300 w-[500px] mx-auto">{anime.synopsis || "No synopsis available."}</p>
        </div>

        {anime.background && (
          <div className="mt-4">
            <p className="font-semibold text-lg mb-2">Background</p>
            <p className="text-gray-300 w-[500px] mx-auto">{anime.background}</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default AnimePage;
