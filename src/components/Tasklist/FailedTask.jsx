import React from 'react'

const FailedTask = ({data}) => {
    return (
        <div className='shrink-0 h-full w-[330px] p-5 bg-yellow-400 rounded-xl '>
            <div className='flex justify-between   items-center '>
                <h3 className='bg-red-600 text-sm inline-block px-3 py-1 rounded text-white'>{data.category}</h3>
                <h4 className='text-sm'> {data.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-3'>{data.description}</p>
            <div className='mt-2'>
                <button className='full'>Failed</button>
            </div>
        </div>
    )
}

export default FailedTask