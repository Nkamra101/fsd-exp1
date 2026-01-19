

import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (password === "password") {
      login(email);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      
<center>
    <h2>Login</h2>
      <input type="email" placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
<br/> <br />
      <input type="password" placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br/>
      <button type="submit">Login</button>
        </center>
    </form>
  );
}

export default Login;
