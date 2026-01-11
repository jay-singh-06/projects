import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import TextForm from "./components/TextForm.jsx";
import NavBar from "./components/NavBar.jsx";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; 
import About from "./components/About.jsx"
import React,{useState} from'react';
import Alert from "./components/Alert.jsx";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";


function App() {
  const [mode, setMode] = useState('light');
  const [alert,setAlert]=useState(null);

  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })

    setTimeout(()=>{
      setAlert(null);
    },3000);
  }

  const toggleMode=()=>{
    if(mode==='light'){
      setMode('dark')
      document.body.style.backgroundColor='grey';
      showAlert("Dark mode has enabled","success")
    }else{
      setMode('light')
      document.body.style.backgroundColor='white';
      showAlert("Light mode has enabled","success")

    }
  }

  return (
    <>
    <Router>
    <NavBar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode}/>
    <Alert alert={alert}/>
      <div className="container my-3">
        <Routes>
          <Route  path="/about"
          element={<About  mode={mode} />}
          />
          <Route  path="/"
          element={
            <TextForm heading="Try TextUtils-word counter,character counter,Remove extra spaces" 
        showAlert={showAlert }
        />
          }
          />
        </Routes>
      </div>
      </Router>
    </>
  );
}

export default App;
