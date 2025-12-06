import { Blocks, Eye, EyeOff } from 'lucide-react'
import React, { useState } from 'react'
import auth from "../assets/auth.jpg"
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Label } from '../components/ui/label'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { toast } from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';



const Signup = () => {
  const[showEyeButton, setshowEyeButton]= useState(false);

  const navigate = useNavigate();

const[user, setUser]= useState({
  firstName:"",
  lastName:"",
  email:"",
  password:""
})

const handleOnChange =(e)=>{
  const{name, value}= e.target
  setUser((prev)=>({
    ...prev,
    [name]:value
  }))
}

const handleOnSubmit = async(e)=>{
  e.preventDefault()
  console.log(user)
  try {
            const response = await axios.post(`http://localhost:8000/api/v1/user/register`, user, {
                headers: {
                    "Content-Type": "application/json",
                },
                withCredentials: true,
            });
            if (response.data.success) {
                navigate('/login')
                toast.success(response.data.message)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            // console.log(error);
             console.error("Error:", error.message);
            toast.error(error.response.data.message)


        }
}


  return (
    
     <div className='flex h-screen md:pt-14 items-center md:h-[760px]'>
      <div className='hidden md:block'>
       <img src={auth} alt="" className='h-[700px]' />
      </div>

      <div className='flex justify-centeritem-center flex-1 px-4 md-px-0 '>
        <Card className='w-full max-w-md p-6 drop-shadow-lg mb-50 rounded-2xl dark:bg-gray-800 dark:border-gray-600   '> 
          <CardHeader>
            <CardTitle>
              <h1 className='text-center text-xl font-semibold'>Create An Account</h1>
            </CardTitle>
            <p className='mt-2 text-sm font-serif text-center dark:text-grey-300'>Enter your data</p>
          </CardHeader>

          <CardContent>
            <form className='space-y-4' onSubmit={handleOnSubmit}>
              <div className='flex gap-3'>
                <div>
                  <Label>First Name</Label>
                  <Input
                  type="text"
                  placeholder="First Name" 
                  autoComplete="First Name"
                  name="firstName"
                  className="dark:border-gray-600 dark;bg-gray-900"
                  value={user.firstName}
                  onChange={handleOnChange}
                  />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input
                  type="text"
                  placeholder="last Name" 
                  autoComplete="last Name"
                  className="dark:border-gray-600 dark;bg-gray-900"
                  name="lastName"
                  value={user.lastName}
                  onChange={handleOnChange}
                  />
                </div>
              </div>
              <div>
                  <Label>Email</Label>
                  <Input
                  type="email"
                  placeholder="john.doe@example.com" 
                  autoComplete="new-Email"

                  className="dark:border-gray-600 dark;bg-gray-900"
                  name="email"
                  value={user.email}
                  onChange={handleOnChange}
                  />
                </div>

                <div className='relative'>
                  <Label>Password</Label>
                  <Input
                  type= {showEyeButton ? "text":"password" }   
                  placeholder="Create password" 
                  autoComplete="new-password"
                  className="dark:border-gray-600 dark:bg-gray-900"
                  name="password"
                  value={user.password}
                  onChange={handleOnChange}
                  />
                  <button onClick={()=>{setshowEyeButton(!showEyeButton)}} type='button' className='absolute right-3 top-6 text-gray-500'>
                       {showEyeButton?<Eye size={20}/>:<EyeOff size={20}/>}
                  </button>
                </div>
                <Button type="submit" className="w-full">Sign UP</Button>
                <p>Aready have an account<Link to={"/Login"}><span className='underline cursor-pointer hover:text-gray-800 dark:hover:text-gray-100' >Sign in</span></Link> </p>
            </form>
          </CardContent>
        </Card>
      </div>
      <div>

      </div>
     </div> 
  )
}

export default Signup;