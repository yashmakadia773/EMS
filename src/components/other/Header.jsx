import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {
        // const[userName ,setUserName] = useState('')
        // if(!data){
        //     setUserName("Admin")
        // }else{
        //     setUserName(data.firstname)
        // }
        console.log(props.changeUser);
        const logOutUser = ()=>{
            localStorage.setItem('loggedInUser','')
            props.changeUser('')
        }
    
    return (
        <div className='flex items-end justify-between  '>
            <h1 className='text-2xl font-medium' >hello<br/> <span className='text-3xl font-semibold'>.userName 👋</span> </h1>
            <button onClick={logOutUser} className='bg-red-600 hover:bg-red-700 text-white text-lg font-medium py-2 px-5 rounded-xl'>Log out</button>
        </div>
    )
}

export default Header