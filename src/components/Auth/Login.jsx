import React, { useState } from 'react'

const Login = ({handleLogin}) => {
        
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setEmail("")
        setPassword("")

    }
    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 border-emerald-600 p-20 rounded-xl '>
                <form onSubmit={(e) => {
                    submitHandler(e)
                }} action="" className='flex flex-col items-center justify-center '>
                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required
                        className='border-2 mb-4 outline-none border-emerald-600 rounded-full py-4 px-5 text-xl' type="email" placeholder='enter your Email' />

                    <input
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required
                        className='border-2 outline-none border-emerald-600 rounded-full py-4 px-5 text-xl' type="password" placeholder='enter your Password' />

                    <button className='w-full  mt-4 outline-none bg-emerald-600 hover:bg-emerald-700 rounded-full py-3 px-6 text-xl' >Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login