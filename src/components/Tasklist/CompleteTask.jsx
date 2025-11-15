import React from 'react'

const CompleteTask = ({data}) => {
    return (
        <div className='shrink-0 h-full w-[330px] p-5 bg-green-400 rounded-xl '>
            <div className='flex justify-between   items-center '>
                <h3 className='bg-red-600 text-sm inline-block px-3 py-1 rounded text-white'>{data.category}</h3>
                <h4 className='text-sm'> {data.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-3'>{data.description}</p>
            <div className='mt-2'>
                <button className='full bg-blue-500 py-1 px-3'>Complete</button>
            </div>
        </div>)
}

export default CompleteTask