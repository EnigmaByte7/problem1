import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [user, setUser] = useState({})
  const [token, setToken] = useState('')
  const handleChange = (e) => {
    
    const newuser = {
      ...user,
      [e.target.name]: e.target.value
    }
    setUser(newuser)
  }

  const handleSubmit = async () => {
    if(Object.keys(user).length < 2) {
      console.log('invalid credentials');
      return;
    }

    const resp = await fetch('http://localhost:8000/api/register', {
      method: "POST",
      body: JSON.stringify(user),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    const res = await resp.json()
    console.log(res);
    if(!res) return;
    setToken(res.message)
    console.log(res.message);
  }

  const handleLogin = async () => {
    console.log(user);
    
    const resp = await fetch('http://localhost:8000/api/login', {
      method: 'POST',
      body: JSON.stringify(user),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      }
    })

    const res = await resp.json()

    console.log(res);
    
  }

  const handleProtected = async ()=>{ 
    const resp = await fetch('http://localhost:8000/protected', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    const res = await resp.json()
    console.log(res);
    alert(res.message)
  }

  console.log(user);
  
  
  
  return (
    <div className='flex flex-col justify-center gap-4 items-center'>
      <div className='flex flex-row gap-2'>
        <label htmlFor='email' className='text-xl' >Email</label>
        <input type='email' name='email' onChange={handleChange} className='h-8 border-2 rounded-xl border-black p-4'></input>
      </div>      
      <div className='flex flex-row gap-2'>
        <label htmlFor='email' className='text-xl' >Password</label>
        <input type='password' name='password' onChange={handleChange} className='h-8 border-2 rounded-xl border-black p-4'></input>
      </div>
      <button type='button' onClick={handleSubmit} className='bg-blue-400 rounded-2xl px-4 py-2 text-white'>Submit</button>
      <button type='button' onClick={handleLogin} className='bg-blue-400 rounded-2xl px-4 py-2 text-white'>Login</button>
      <button type='button' onClick={handleProtected} className='bg-blue-400 rounded-2xl px-4 py-2 text-white'>See Protected</button>
    </div>
  )
}

export default App

