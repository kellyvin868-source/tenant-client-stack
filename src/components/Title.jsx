import React from 'react'

const Title = ({ text1, icon }) => (
  <div className='flex items-center gap-3 mb-6'>
    <div className='p-2 bg-red-500/10 rounded-xl text-red-400'>
      {icon}
    </div>
    <div>
      <h1 className='text-xl font-bold text-white capitalize'>{text1}</h1>
      <div className='h-0.5 w-8 bg-gradient-to-r from-red-500 to-transparent rounded-full mt-0.5' />
    </div>
  </div>
)

export default Title
