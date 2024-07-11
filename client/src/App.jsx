import "./App.css";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Login } from "./components/Login/Login.jsx";
import { Header } from "./components/Header/Header.jsx";
import { useEffect, useState } from "react";
import API from "./API/API.mjs";
import { Home } from "./components/Home/Home.jsx";
import { PhaseZero } from "./components/PhaseZero/PhaseZero.jsx";
import { PhaseOne } from "./components/PhaseOne/PhaseOne.jsx";
import { PhaseTwo } from "./components/PhaseTwo/PhaseTwo.jsx";
import { PhaseThree } from "./components/PhaseThree/PhaseThree.jsx";
function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [phase, setPhase] = useState(null);
  useEffect(() => {
    phaseCheck();
  }, []);
  const login = (username, password) => {
    API.authenticateUser(username, password)
      .then((res) => setUser(res))
      .catch((err) => setErrorMessage(err.message));
  };
  const onLogout = () => {
    API.signOut().then(() => {
      setUser(null);
      navigate("/");
    });
  };

  const getUser = () => {
    API.fetchUserSession()
      .then((res) => setUser(res))
      .catch(() => {
        setUser(null);
        if (
          window.location.pathname !== "/" &&
          window.location.pathname != "/login"
        )
          navigate("/");
      });
  };
  const navigatePhase = (phase) => {
    switch (phase?.phase_id) {
      case 0:
        navigate("/phase-0");
        break;
      case 1:
        navigate("/phase-1");
        break;
      case 2:
        navigate("/phase-2");
        break;
      case 3:
        navigate("/phase-3");
        break;
      default:
        return null;
    }
  };
  const phaseCheck = () => {
    API.fetchCurrentPhase().then((phase) => {
      setPhase(phase);
      navigatePhase(phase);
    });
  };
  const changePhase = () => {
    API.progressToNextPhase().then((phase) => {
      setPhase(phase);
      navigatePhase(phase);
    });
  };
  const pathCheck = () => {
    switch (phase?.phase_id) {
      case 0:
        return <Navigate to="/phase-0" />;
      case 1:
        return <Navigate to="/phase-1" />;
      case 2:
        return <Navigate to="/phase-2" />;
      case 3:
        return <Navigate to="/phase-3" />;
      default:
        return null;
    }
  };
  return (
    <>
      <Header user={user} onLogout={onLogout} getUser={getUser} />

      <Routes>
        {<Route path="/" element={user ? pathCheck() : <Home />} />}

        <Route
          path="/login"
          element={
            <Login login={login} errorMessage={errorMessage} user={user} />
          }
        />
        <Route
          path="/phase-0"
          element={<PhaseZero user={user} phaseCheck={phaseCheck} />}
        />
        <Route
          path="/phase-1"
          element={
            <PhaseOne user={user} changePhase={changePhase} phase={phase} />
          }
        />
        <Route
          path="/phase-2"
          element={<PhaseTwo user={user} changePhase={changePhase} />}
        />
        <Route
          path="/phase-3"
          element={
            <PhaseThree user={user} phaseCheck={phaseCheck} phase={phase} />
          }
        />
      </Routes>
    </>
  );
}

export default App;
