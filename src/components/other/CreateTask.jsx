import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvide'

export const CreateTask = (props) => {
    const [userData, setUserData] = useContext(AuthContext)
    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')
    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        // setTask({ taskTitle, taskDesciption, taskDate, category, asignTo, active: false, newTask: true, failed: true, completed: false })

        const newTask = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            asignTo,
            active: false,
            newTask: true,
            failed: false,
            completed: false
        };

        setNewTask(newTask)
        // =====================


        const data = [...userData]
        console.log(data, "1 time");

        data.forEach(function (employee) {
            if (asignTo == employee.firstname) {

                employee.tasks.push(newTask)
                employee.taskNumbers.newTask = employee.taskNumbers.newTask + 1
            }
        })

        setUserData(data)
        console.log(data, "sec time");

        // localStorage.setItem("employees", JSON.stringify(data))
        setTaskTitle("")
        setTaskDate("")
        setCategory("")
        setAsignTo("")
        setTaskDescription("")

    }
    return (
        <div>
            <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
                <form onSubmit={(e) => {
                    submitHandler(e)
                }} className='flex flex-wrap  w-full items-start justify-between'>

                    <div className='w-[50%]'>
                        <div>
                            <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                            <input
                                onChange={(e) => { setTaskTitle(e.target.value) }}
                                value={taskTitle}
                                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='make ui design' />
                        </div>
                        <div>
                            <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                            <input
                                onChange={(e) => { setTaskDate(e.target.value) }}
                                value={taskDate}
                                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="date" name="" id="" />
                        </div>
                        <div>
                            <h3 className='text-sm text-gray-300 mb-0.5'>Asign To</h3>
                            <input
                                onChange={(e) => { setAsignTo(e.target.value) }}
                                value={asignTo}
                                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='employ Name' />
                        </div>
                        <div>
                            <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                            <input
                                onChange={(e) => { setCategory(e.target.value) }}
                                value={category}
                                className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='design,dev ,ext.' />
                        </div>
                    </div>

                    <div className='w-1/2 flex flex-col items-center'>
                        <h3 className='text-sm text-gray-300 mb-0.5'>description</h3>
                        <textarea
                            onChange={(e) => { setTaskDescription(e.target.value) }}
                            value={taskDescription}
                            className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-2 border-gray-400 ' name="" id="" cols="30" rows="10"></textarea>
                        <button className=' bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full cursor-pointer hover:bg-emerald-600'>Create Task</button>
                    </div>

                </form>
            </div>
        </div>
    )
}
