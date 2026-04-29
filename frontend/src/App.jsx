import LoginForm from "./login";



function app() {
  return (
    <>
      <LoginForm />
    </>
  );
}

export default app;
/*import { useState } from "react";

function LoginForm() {
  const [Login, setLogin] = useState(false);

  const [formData, setFormData] = useState({
  
    name: "",
    email: "",
    password: ""
  });

  const handleForm = (e) => {
    if (e.type === "change") {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }

    if (e.type === "submit") {
      e.preventDefault();
    

      if (Login) {
        console.log("Login Data:", {
          email: formData.email,
          password: formData.password
        });
        alert("Login successfully!");
      } else {
        console.log("Register Data:", formData);
        alert("Registered successfully!");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-blue-400">
      
      <form
        onSubmit={handleForm}
        className="bg-white p-8 rounded-xl shadow-lg w-80"
      >
        
        <h2 className="text-xl font-bold mb-6 border-b pb-2 text-gray-700">
          {Login ? "Login" : "Registration"}
        </h2>

        
        {!Login && (
          <>
         <input
              type="text"
              name="name"
              placeholder="Enter your Full Name"
              onChange={handleForm}
              className="w-full mb-4 p-2 border rounded-md"
            />
          </>
        )}

       
        <input
          type="email"
          name="email"
          placeholder="Enter your Email"
          onChange={handleForm}
          className="w-full mb-4 p-2 border rounded-md"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter your Password"
          onChange={handleForm}
          className="w-full mb-5 p-2 border rounded-md"
        />

        <button
          type="submit"
          className={`w-full text-white py-2 rounded-md ${
            Login ? "bg-blue-600" : "bg-green-600"
          }`}
        >
          {Login ? "Login Now" : "Register Now"}
        </button>

        
        <p className="text-sm text-center mt-4 text-gray-600">
          {Login ? "Don’t have an account?" : "Already have an account?"}{" "}
          
          <span
            onClick={() => setLogin(!Login)}
            className="text-blue-600 font-medium cursor-pointer hover:underline"
          >
            {Login ? "Register" : "Login now"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginForm;*/

  // make sure the path is correct
