import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { useRef, useState } from "react";
import { IoIosEye } from "react-icons/io";
import { IoEyeOffSharp } from "react-icons/io5";
import { auth } from "../Register/firebaseData";
import { Link } from "react-router-dom";

const Login = () => {
    const [show, setShow] = useState(false)
    const [success, setSuccess] = useState(false)
    const [errorMsg, SetErrorMsg] = useState('')
    const emailRef = useRef()
    const handleLogin = e =>{
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password);
        SetErrorMsg("")
        setSuccess(false)

        signInWithEmailAndPassword(auth, email, password)
        .then(result => {
            console.log(result);
            if(!result.user.emailVerified){
              alert("Please Verify Your Email Address!")
            }
            else{
              setSuccess(true)
            }
        })
        .catch(error =>{
            console.log(error);
            SetErrorMsg(error.message)
        })
    }
    const handleForgotPass = () =>{
    const email = emailRef.current.value;
      sendPasswordResetEmail(auth, email)  
      .then(()=>{
        console.log('password reset email sent');
      })
      .catch((error)=>{
        console.log(error);
      })
      
    }
    return (
       <div className="card bg-base-100 w-full mt-30 mx-auto max-w-md shrink-0 shadow-2xl ">
             <div className="card-body space-y-5">
               <h1 className="text-5xl text-center my-7 font-bold">Login now</h1>
               <form onSubmit={handleLogin} className=" space-y-3">
                 <label className="label">Email</label>
                 <input
                   type="email"
                   ref={emailRef}
                   name="email"
                   className="input w-full"
                   placeholder="Email"
                 />
                 <label className="label">Password</label>
                 <div className="relative">
                   <input
                     type={`${show ? "text" : "password"}`}
                     name="password"
                     className="input w-full"
                     placeholder="Password"
                   />
                   <button
                   type="button"
                     onClick={() => setShow(!show)}
                     className=" btn-xs absolute top-2 right-3"
                   >
                     {show ? (
                       <IoEyeOffSharp size={20}></IoEyeOffSharp>
                     ) : (
                       <IoIosEye size={20}></IoIosEye>
                     )}
                   </button>
                 </div>
                 <div>
                   <a
                   onClick={handleForgotPass}
                   className="link link-hover">Forgot password?</a>
                 </div>
                 <label className="label my-3">
                   <input type="checkbox" defaultChecked name="terms" className="checkbox" />
                   Accept Our Term And Condition
                 </label>
                 <button className="btn btn-neutral w-full mt-4">Login</button>
                 {
                    errorMsg && <p className="text-red-400 text-lg">{errorMsg}</p>
                 }
                 {
                  success && <p className="text-green-400 text-lg">User Create Successfully</p>
                 }
                 <p className="text-lg">New To This Website? Please <Link className="text-blue-500 font-bold" to={'/signup'}>Sign Up</Link></p>
               </form>
             </div>
           </div>
    );
};

export default Login;