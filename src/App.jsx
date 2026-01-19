import { useContext } from "react";
import Login from "./components/login";
import Dashboard from "./components/dashboard";

import { AuthContext } from "./context/AuthContext";

function App() {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <>
      {isLoggedIn ? <Dashboard /> : <Login />}
    </>
  );
}

export default App;
