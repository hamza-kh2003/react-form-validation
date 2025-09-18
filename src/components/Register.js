import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faTimes,
  faInfoCircle,
} from "@fortawesome/free-solid-svg-icons";

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
//import { supabase } from "../api/subBase";
import axios from "../api/axios";

const usernameRegex = /^[A-Za-z][A-Za-z0-9_]{2,15}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const Register = () => {
  const usernameRef = useRef(null);
  const errRef = useRef(null);

  const [pwd, setPwd] = useState("");
  const [validPwd, setvalidPwd] = useState(false);
  const [pwdFocus, setPwdFocus] = useState(false);

  const [user, setUser] = useState("");
  const [validName, setvalidName] = useState(false);
  const [userFocus, setUserFocus] = useState(false);

  const [email, setEmail] = useState("");
  const [validEmail, setValidEmail] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);

  const [matchPwd, setMatchPwd] = useState("");
  const [validMatch, setvalidMatch] = useState(false);
  const [matchFocus, setMatchFocus] = useState(false);

  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const [checked, setChecked] = useState(false);
  const [checked2, setChecked2] = useState(false);
  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  useEffect(() => {
    setvalidName(usernameRegex.test(user));
  }, [user]);
  useEffect(() => {
    setValidEmail(emailRegex.test(email));
  }, [email]);

  useEffect(() => {
    setvalidPwd(passwordRegex.test(pwd));
    setvalidMatch(pwd === matchPwd);
  }, [pwd, matchPwd]);

  useEffect(() => {
    setErrMsg("");
  }, [user, matchPwd, pwd]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v1 = /^[A-Za-z][A-Za-z0-9_]{2,15}$/;
    const v2 =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const v3 = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!v1.test(user) || !v2.test(pwd) || !v3.test(email)) {
      setErrMsg("Invalid entry");
      return;
    }

    try {
      const res = await axios.post("/signup", {
        email: email,
        password: pwd,
      });
      console.log(res.data.created_at);
      console.log("User registered:", res.data);
      setSuccess(true);
    } catch (err) {
      console.log(email.split(""));
      console.error("Error:", err.response?.data);
      if (!err.response) {
        setErrMsg("No Server Response");
      } else if (err.response.status === 400) {
        setErrMsg(err.response.data?.msg || "Bad Request");
      } else {
        setErrMsg(err.response.data?.msg || "Registration failed");
      }
    }

    /* try {
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: pwd,
      });

      if (error) {
        setErrMsg(error.message); // يعرض الخطأ من Supabase
        return;
      }

      console.log("User registered:", data.user);
      setSuccess(true);
      setUser("");
      setEmail("");
      setPwd("");
      setMatchPwd("");
    } catch (err) {
      console.error("Unexpected error:", err);
      setErrMsg("Registration failed");
    }*/
  };
  return (
    <>
      {success ? (
        <section>
          <h1>success!</h1>
          <Link to="/login">Login</Link>
        </section>
      ) : (
        <section className="max-w-[450px] w-full">
          {errMsg && (
            <p className="" ref={errRef}>
              {errMsg}
            </p>
          )}
          <form
            className="bg-black/40 p-8 w-full rounded-md"
            onSubmit={handleSubmit}
          >
            <h1 className="font-semibold text-3xl mb-10">Register</h1>
            <div className="mb-8">
              <label htmlFor="username">Username:</label>
              {!validName && user && (
                <span>
                  <FontAwesomeIcon icon={faTimes} color="red" />
                </span>
              )}
              {validName && (
                <span>
                  <FontAwesomeIcon icon={faCheck} color="green" />
                </span>
              )}
              <br />

              <input
                className="w-full text-black p-2 rounded-md outline-none"
                type="text"
                id="username"
                autoComplete="off"
                ref={usernameRef}
                required
                value={user}
                onChange={(e) => setUser(e.target.value)}
                onFocus={() => setUserFocus(true)}
                onBlur={() => setUserFocus(false)}
              />
              {user && userFocus && !validName && (
                <p className="bg-black/50 text-white rounded-md p-2 mt-2">
                  <span>
                    <FontAwesomeIcon icon={faInfoCircle} />
                  </span>
                  Username must start with a letter, can include letters,
                  numbers, and underscores (_), and be 3–16 characters long.
                </p>
              )}
            </div>
            <div className="mb-8">
              <label htmlFor="email">Email:</label>
              {!validEmail && email && (
                <span>
                  <FontAwesomeIcon icon={faTimes} color="red" />
                </span>
              )}
              {validEmail && (
                <span>
                  <FontAwesomeIcon icon={faCheck} color="green" />
                </span>
              )}
              <br />

              <input
                className="w-full text-black p-2 rounded-md outline-none"
                type="email"
                id="email"
                autoComplete="off"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setEmailFocus(true)}
                onBlur={() => setEmailFocus(false)}
              />
              {email && emailFocus && !validEmail && (
                <p className="bg-black/50 text-white rounded-md p-2 mt-2">
                  <span>
                    <FontAwesomeIcon icon={faInfoCircle} />
                  </span>
                  Email must be a valid format, for example: "user@example.com".
                  It should include a local part, an "@" symbol, and a domain
                  name with a valid extension.
                </p>
              )}
            </div>

            <div className="mb-8">
              <label htmlFor="password">Password:</label>
              {!validPwd && pwd && (
                <span>
                  <FontAwesomeIcon icon={faTimes} color="red" />
                </span>
              )}
              {validPwd && (
                <span>
                  <FontAwesomeIcon icon={faCheck} color="green" />
                </span>
              )}
              <br />
              <div className="relative w-full">
                <input
                  type={checked ? "text" : "password"}
                  id="password"
                  className="w-full text-black p-2 rounded-md outline-none"
                  required
                  autoComplete="new-password"
                  value={pwd}
                  onChange={(e) => {
                    setPwd(e.target.value);
                  }}
                  onFocus={() => setPwdFocus(true)}
                  onBlur={() => setPwdFocus(false)}
                />
                <input
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4"
                  type={"checkbox"}
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                />
              </div>

              {pwdFocus && !validPwd && (
                <p className="bg-black/50 text-white rounded-md p-2 mt-2">
                  <span>
                    <FontAwesomeIcon icon={faInfoCircle} />
                  </span>
                  Password must be at least 8 characters long and include at
                  least one uppercase letter, one lowercase letter, one number,
                  and one special character (!@#$%^&*).
                </p>
              )}
            </div>
            <div className="mb-8">
              <label htmlFor="matchpsw">Confirm password:</label>
              {!validMatch && matchPwd && (
                <span>
                  <FontAwesomeIcon icon={faTimes} color="red" />
                </span>
              )}
              {validMatch && matchPwd && (
                <span>
                  <FontAwesomeIcon icon={faCheck} color="green" />
                </span>
              )}
              <br />
              <div className="relative w-full">
                <input
                  type={checked2 ? "text" : "password"}
                  id="matchpsw"
                  className="w-full text-black p-2 rounded-md outline-none"
                  required
                  autoComplete="new-password"
                  value={matchPwd}
                  onChange={(e) => {
                    setMatchPwd(e.target.value);
                  }}
                  onFocus={() => setMatchFocus(true)}
                  onBlur={() => setMatchFocus(false)}
                />
                <input
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4"
                  type={"checkbox"}
                  checked={checked2}
                  onChange={(e) => setChecked2(e.target.checked)}
                />
              </div>
              {matchFocus && !validMatch && (
                <p className="bg-black/50 text-white rounded-md p-2 mt-2">
                  <span>
                    <FontAwesomeIcon icon={faInfoCircle} />
                  </span>
                  Must Match The Previos Password.
                </p>
              )}
            </div>
            <button
              className="mb-5 w-full p-3 text-black rounded-md bg-white disabled:bg-gray-500/60 disabled:cursor-not-allowed"
              disabled={!validMatch || !validPwd || !validName || !validEmail}
            >
              Sign Up
            </button>

            <p>Already registered?</p>
            <Link to="/login" className="underline decoration-2 text-lg">
              Sign in
            </Link>
          </form>
        </section>
      )}
    </>
  );
};

export default Register;
