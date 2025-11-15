import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvide'

const AllTask = () => {
    const [userData,setUserData] = useContext(AuthContext)
    // console.log(authData.admin);


    return (
        <div className='bg-[#1c1c1c] p-4 mt-10 rounded '>
            <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded '>
                <h2 className='text-lg font-medium w-1/5 '>empoyee name</h2>
                <h3 className='text-lg font-medium w-1/5 '>New task</h3>
                <h5 className='text-lg font-medium w-1/5 '>Active Task</h5>
                <h5 className='text-lg font-medium w-1/5 '>completed</h5>
                <h5 className='text-lg font-medium w-1/5 '>failed</h5>
            </div>
            <div className='h-[80%] '>
                {userData.map(function (e, idx) {
                    return <div key={idx} className='border-1 border-emerald-300   mb-2 py-2 px-4 flex justify-between rounded'>
                        <h2 className='text-lg font-medium w-1/5 '>{e.firstname}</h2>
                        <h3 className='text-lg font-medium w-1/5 text-blue-400'>{e.taskNumbers.newTask}</h3>
                        <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{e.taskNumbers.active}</h5>
                        <h5 className='text-lg font-medium w-1/5 '>{e.taskNumbers.completed}</h5>
                        <h5 className='text-lg font-medium w-1/5 text-red-600'>{e.taskNumbers.failed}</h5>
                    </div>

                })} 
            </div>

        </div>
    )
}

export default AllTask