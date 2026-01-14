import React, { useRef, useState } from "react";
import Header from "./Header";
import { validateData } from "../utils/validate";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const emailId = useRef(null);
  const password = useRef(null);
  const handleSignUpForm = () => {
    const isValid = validateData(emailId.current.value, password.current.value);
    setErrorMessage(isValid);
  };
  const toggleSignUpForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="
https://assets.nflxext.com/ffe/siteui/vlv3/ce462eb6-4d7f-4c9a-9f61-93cb535a64fd/web/IN-en-20260105-TRIFECTA-perspective_5ec818ea-11f4-4bff-a409-8f36e9f9a1e2_medium.jpg"
          alt=""
        />
      </div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="absolute w-3/12 p-12 bg-black my-36 mx-auto right-0 left-0 opacity-75"
      >
        <h1 className="my-5 text-white">
          {isSignInForm ? "Sign Up" : "Sign In"}
        </h1>
        {isSignInForm && (
          <input
            type="text"
            placeholder="Name"
            name=""
            id=""
            className="p-4 my-2 bg-gray-800 w-full text-gray-50"
            style={{ width: "100%" }}
          />
        )}
        <input
          ref={emailId}
          type="text"
          placeholder="Email"
          name=""
          id=""
          className="p-4 my-2 bg-gray-800 w-full text-gray-50"
          style={{ width: "100%" }}
        />
        <input
          ref={password}
          type="password"
          placeholder="Password"
          name=""
          id=""
          style={{ width: "100%" }}
          className="p-4 my-2 text-gray-50 w-full bg-gray-800"
        />
        <p className="text-red-600">{errorMessage}</p>
        <button
          className="p-4 my-4 w-full bg-red-700 text-white cursor-pointer"
          onClick={handleSignUpForm}
        >
          {isSignInForm ? "Sign Up" : "Sign In"}
        </button>
        <p
          className="p-4 my-5 text-white cursor-pointer"
          onClick={toggleSignUpForm}
        >
          {isSignInForm
            ? "Already Regiestered? Sign In"
            : "New to Netflix? Sign Up"}
        </p>
      </form>
    </div>
  );
};

export default Login;
