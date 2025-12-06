import { Blocks, Eye, EyeOff, Loader } from "lucide-react";
import React, { useState } from "react";
import auth from "../assets/auth.jpg";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Link , useNavigate } from "react-router-dom";
import axios from "axios";
import { setLoading, setUser } from "../redux/authSlice";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";


const Login = () => {
  const [showEyeButton, setshowEyeButton] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {loading}= useSelector(store=> store.auth)

  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };




  const handleOnSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(
        `http://localhost:8000/api/v1/user/login`,
        input,
        {
          headers: {
            "Content-Type": "application/json"},
          withCredentials: true,
        }
      );
      if (response.data.success) {
        
        navigate("/");
        dispatch(setUser(response.data.user));
        
        //dispatch method ne user ko store save kar diya 
        toast.success(response.data.message);
       
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      // toast.error(error.response.data.message);
    }finally{
      setLoading(false)
    }
  };

  return (
    <div className="flex h-screen md:pt-14 items-center md:h-[760px]">
      <div className="hidden md:block">
        <img src={auth} alt="" className="h-[700px]" />
      </div>

      <div className="flex justify-centeritem-center flex-1 px-4 md-px-0 ">
        <Card className="w-full max-w-md p-6 drop-shadow-lg mb-50 rounded-2xl dark:bg-gray-800 dark:border-gray-600   ">
          <CardHeader>
            <CardTitle>
              <h1 className="text-center text-xl font-semibold">
                Login into your account
              </h1>
            </CardTitle>
            <p className="mt-2 text-sm font-serif text-center dark:text-grey-300">
              Enter your details below to login your account
            </p>
          </CardHeader>

          <CardContent>
            <form className="space-y-4" onSubmit={handleOnSubmit}>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="john.doe@example.com"
                  autoComplete="new-Email"
                  className="dark:border-gray-600 dark;bg-gray-900"
                  name="email"
                  value={input.email}
                  onChange={handleOnChange}
                />
              </div>

              <div className="relative">
                <Label>Password</Label>
                <Input
                  type={showEyeButton ? "text" : "password"}
                  placeholder="Enter Your password"
                  autoComplete="new-password"
                  className="dark:border-gray-600 dark:bg-gray-900"
                  name="password"
                  value={input.password}
                  onChange={handleOnChange}
                />
                <button
                  onClick={() => {
                    setshowEyeButton(!showEyeButton);
                  }}
                  type="button"
                  className="absolute right-3 top-6 text-gray-500"
                >
                  {showEyeButton ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              <Button type="submit" className="w-full">
                {
                  loading ? (
                    <>
                    <Loader className="mr-4 w-4 h-4 animate-spin"/>
                    Please wait
                    </>
                  ): ("Login")
                }
              </Button>
              <p className="text-center">
                Don't have an account{" "}
                <Link to={"/Signup"}>
                  <span className="underline cursor-pointer hover:text-gray-800 dark:hover:text-gray-100">
                    Sign up
                  </span>
                </Link>{" "}
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
      <div></div>
    </div>
  );
};

export default Login;
