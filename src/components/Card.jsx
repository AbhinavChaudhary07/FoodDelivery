import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";

function Card({name,image,id,price,type}) {
  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3'>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
    <img src={image} alt="" className='object-cover'/>
      </div>
      <div className='text-2xl font-semibold'>
    {name}
      </div>
      <div className='w-[100%] flex justify-between items-center'>
     <div className='text-lg font-semibold text-green-500'>Rs {price}/-</div>
     <div className='flex justify-center items-center gap-2 text-green-500 text-lg font-semibold '><LuLeafyGreen /><span>{type}</span></div>
      </div>
      <button className='w-full p-3 rounded-lg bg-green-300 text-gray-700 font-semibold hover:bg-green-400 transition-all shadow-lg'>Add To Cart</button>
    </div>
  )
}

export default Card
