import { useRef, useState, useEffect, useContext } from "react";
import AuthContext from "../context/AuthProvider";
import { Link } from "react-router-dom";
//import axios from "../api/axios";
import { supabase } from "../api/subBase";

const Login = () => {
  const { setAuth } = useContext(AuthContext);
  const userRef = useRef();
  const errRef = useRef();

  const [user, setUser] = useState("");
  const [pwd, setPwd] = useState("");
  const [email, setEmail] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const [success, setSuccsess] = useState(false);

  useEffect(() => {
    userRef.current.focus();
  }, []);

  useEffect(() => {
    setErrMsg("");
  }, [pwd, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* try {
      const response = await axios.post(
        "/token?grant_type=password",
        qs.stringify({
          email,
          password: pwd,
        }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );

      console.log(response.data);

      setUser("");
      setPwd("");
      setSuccsess(true);
    } catch (err) {
      setErrMsg(err.response?.data?.error_description || err.message);
    }*/
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pwd,
      });

      if (error) throw error;

      console.log("Login success:", data);
      setUser("");
      setPwd("");
      setSuccsess(true);
    } catch (err) {
      console.error(err);
      setErrMsg(err.message);
    }
  };

  return (
    <>
      {success ? (
        <section className="max-w-[450px]   w-full p-4 bg-black/40">
          <h1 className="font-bold text-2xl mb-8">You are logged in!</h1>
          <a href="#" className="underline">
            Go to Home
          </a>
        </section>
      ) : (
        <section className="bg-black/40 p-6 max-w-[450px] w-full rounded-md">
          {errMsg && <p>{errMsg}</p>}
          <h1 className="font-semibold text-3xl mb-7">Sign In</h1>
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="user">Username:</label>
              <br />
              <input
                type="text"
                id="user"
                className="p-2 rounded-md w-full outline-blue-500 text-black"
                ref={userRef}
                autoComplete="off"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="email">Email:</label>
              <br />
              <input
                type="email"
                id="email"
                className="p-2 rounded-md w-full outline-blue-500 text-black"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-8">
              <label htmlFor="password">Password:</label>
              <br />
              <input
                type="password"
                id="password"
                className="p-2 rounded-md w-full outline-blue-500 text-black"
                value={pwd}
                autoComplete="off"
                onChange={(e) => setPwd(e.target.value)}
                required
              />
            </div>
            <button className="w-full bg-white text-black hover:bg-transparent hover:border duration-75 rounded-md p-3 font-bold text-xl mb-5">
              Sign In
            </button>
            <p>Need an Account?</p>
            <Link to="/" className="underline decoration-2 text-lg">
              Sign Up
            </Link>
          </form>
        </section>
      )}
    </>
  );
};

export default Login;
