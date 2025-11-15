import React from 'react'

const NewTask = ({data}) => {
    return (
        <div className='shrink-0 h-full w-[330px] p-5 bg-red-400 rounded-xl '>
            <div className='flex justify-between   items-center '>
                <h3 className='bg-red-600 text-sm inline-block px-3 py-1 rounded text-white'>{data.category}</h3>
                <h4 className='text-sm'> {data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-3'>{data.taskDescription}</p>
            <div className='mt-4'>  
                <button className='bg-green-500 py-1 px-2 text-sm'>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask