import React from 'react'
import { Spinner } from "flowbite-react";

const Load = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <Spinner color="failure" aria-label="Purple spinner example" size='xl'/>
    </div>
  )
}

export default Load
