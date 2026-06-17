import React from 'react'
import Nav from '../components/Nav'
import { categories } from '../Category'
import Card from '../components/Card'
import { food_items } from './food.js'

function Home() {
  return (
    <div className='bg-slate-200 w-full min-h-screen'>
      <Nav/>
      <div className='flex  flex-wrap justify-center items-center gap-6 w-[100%]'>
        {categories.map((item)=>{
          return  <div className="bg-white rounded-xl w-[120px] h-[130px] flex flex-col items-start gap-5 p-5 text-[16px] font-bold text-gray-600 shadow-xl hover:bg-green-200 cursor-pointer  transition-all">
            {item.image}
            {item.name}
            </div>
})}
      </div>
      
      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-5'>
        {food_items.map((item)=>(
        <Card name={item.food_name} image={item.food_image}
        price={item.price} id={item.id} type={item.food_type}/>
        ))}
      </div>
    
    </div>
    
  )
}

export default Home
