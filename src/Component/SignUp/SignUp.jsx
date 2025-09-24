import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { auth } from "../Register/firebaseData";
import { useState } from "react";
import { IoIosEye } from "react-icons/io";
import { IoEyeOffSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [show, setShow] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const term = e.target.terms.checked
    console.log(email, password, term, name, photo);
    setSuccess(false);
    setErrorMessage("");
    if(!term){
        setErrorMessage("Please Accept Our Term And Condition")
        return;
    }
    const numberCheck = /^(?=.*\d).+$/;
    const UpWordCheck = /^(?=.*[A-Z]).+$/;
    const LwWordCheck = /^(?=.*[a-z]).+$/;
    const lengthCheck = /^.{6,}$/;
    if (numberCheck.test(password) === false) {
      setErrorMessage("Password must contain at least one digit");
      return;
    }
    if (UpWordCheck.test(password) === false) {
      setErrorMessage(
        "Input must contain at least one uppercase letter (A–Z)."
      );
      return;
    }
    if (LwWordCheck.test(password) === false) {
      setErrorMessage(
        "Input must contain at least one lowercase letter (a–z)."
      );
      return;
    }
    if (lengthCheck.test(password) === false) {
      setErrorMessage("Input must be exactly 6 characters long.");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result);
        // email verification
        sendEmailVerification(result.user)
        .then(()=>{
          setSuccess(true);
          alert("User Create Successfully")
          // update profile--
          const profile = {
            displayName : name,
            photoURL: photo,
          }
          updateProfile(auth.currentUser, profile)
          .then(()=>{
            console.log("user Profile updated");
          })
          .catch((error)=>{
            console.log(error);
          })
        })
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(error.message);
      });
  };
  return (
    <div className="card bg-base-100 w-full mt-30 mx-auto max-w-md shrink-0 shadow-2xl ">
      <div className="card-body space-y-5">
        <h1 className="text-5xl font-bold">Sign Up now!</h1>
        <form onSubmit={handleSubmit} className=" space-y-3">
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input w-full"
            placeholder="Email"
          />
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            className="input w-full"
            placeholder="Your Name"
          />
          <label className="label">Photo</label>
          <input
            type="text"
            name="photo"
            className="input w-full"
            placeholder="Photo URL"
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
          <label className="label my-3">
            <input type="checkbox" defaultChecked name="terms" className="checkbox" />
            Accept Our Term And Condition
          </label>
          <button className="btn btn-neutral w-full mt-4">Sign Up</button>
          <p className="text-lg my-2">Already have an account? Please <Link to={'/login'} className="text-blue-500 font-medium text-xl underline">Login</Link> </p>
        </form>
        {errorMessage && <p className="text-red-600 text-lg">{errorMessage}</p>}
        {success && (
          <p className="text-lg text-green-500">User Created Successfully</p>
        )}
      </div>
    </div>
  );
};

export default SignUp;
