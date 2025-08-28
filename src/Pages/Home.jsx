import { useEffect, useState } from 'react'
import Search from '../components/Search'
import Load from '../components/Load'
import AnimeCard from '../components/AnimeCard'
import { useDebounce } from 'react-use'
import { Link } from 'react-router-dom'

const Home = () => {
  
    const [searchTerm, setSearchTerm] = useState('')
  const [animeList, setAnimeList] = useState([])
  const [errorMessage, setErrorMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');


  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchAnime = async (query = '', page = 1) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      let url = '';

      if (query.trim() === '') {
        url = `https://api.jikan.moe/v4/anime?page=${page}`;
      } else {
        url = `https://api.jikan.moe/v4/anime?q=${query}&page=${page}`;
      }


      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to Fetch Movies!');
      }

      const data = await response.json();

      if (!data.data || data.data.length === 0) {
        setErrorMessage('No results found');
        setAnimeList([]);
        return;
      }

      if (page === 1) {
        setAnimeList(data.data);
      } else {
        setAnimeList(prev => [...prev, ...data.data]);
      }

    } catch (error) {
      console.error('Error fetching anime:', error);
      setErrorMessage('Something went wrong. Try again later.');
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchAnime(debouncedSearchTerm)

  }, [debouncedSearchTerm])

  return (
    <main className="p-6">
      <header className="text-center">
        <img className="mx-auto" src="/hero.png" alt="Hero Banner" />
        <h1 className="text-white text-3xl font-bold">
          Find{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
            Animes
          </span>
          {' '}
          You'll Enjoy Without Hassle
        </h1>
      </header>

      <div className="mt-6">
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>
      <section>
        <br></br>
        <h2 className='text-white text-3xl mt-[40px] ml-14'>All Animes</h2>

        {isLoading ? (<Load />) : errorMessage ? (<p className='text-red-500'>{errorMessage}</p>) :
          (
            <ul className="flex flex-wrap gap-6 justify-center mt-6">
              {animeList.map((anime) => (
                <Link key={anime.mal_id} to={`/anime/${anime.mal_id}`}>
                <AnimeCard anime={anime} />
                </Link>
              ))}
            </ul>
          )

        }

        {hasNextPage && !isLoading && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => {
                const nextPage = page + 1;
                setPage(nextPage);
                fetchAnime(searchTerm, nextPage);
              }}
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
            >
              Load More
            </button>
          </div>
        )}

      </section>
    </main>
  )

}

export default Home