// import React from 'react'
import Image from "next/image"
function page() {
  return (
    <div>
        <h1>This is my blog page</h1>
        <Image src="/nature.png"alt="Blog-Image" width={800} height={800} loading="lazy"
        placeholder="blur"blurDataURL="/blur.png"/>
    </div>
  )
}

export default page