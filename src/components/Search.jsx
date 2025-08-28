import React from 'react'

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="flex items-center justify-center mt-6">
      <div className=" p-2 flex items-centerbg-gradient-to-r from-purple-600 to-blue-400 shadow-md w-120">
        <img src="search.svg" alt="Search" className="w-6 h-6 mr-4 mt-2" />
        <input
          type="text"
          placeholder="Search Movies Here!!!"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="flex-1 outline-none bg-transparent text-white "
        />
      </div>
    </div>
  )
}

export default Search
