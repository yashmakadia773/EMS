import React from 'react'
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../Tasklist/TaskList'

const EmployeDeshbord = (props) => {

  return (
    <div>
      <div className='p-8 bg-[#1c1c1c] h-screen ' >
        <Header changeUser={props.changeUser} data={props.data} />
        <TaskListNumber data={props.data} />
        <TaskList data={props.data} />
      </div>
    </div>
  )
}

export default EmployeDeshbord