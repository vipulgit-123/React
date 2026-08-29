 import './App.css';
import Navbar from "./components/Navbar";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import TextForm from "./components/TextForm";
 import {useState} from "react";
 import Alert from "./components/Alert";
 import About from "./components/About";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {
    const [mode, setMode] = useState('light') //whether dark mode is on or not
    const [alert, setAlert ]  = useState(null)

    const showAlert  = (messgae, type) => {
        setAlert({
            msg: messgae,
            type:type
        })
        setTimeout(() =>{
            setAlert(null)
        },1500)
    }

    const removeBodyClassess=() => {
        document.body.classList.remove('bg-primary')
        document.body.classList.remove('bg-success')
        document.body.classList.remove('bg-danger')
        document.body.classList.remove('bg-info')
        document.body.classList.remove('bg-warning')
        document.body.classList.remove('bg-secondary')
    }


    const togglemode = (cls) =>{
        removeBodyClassess()
        console.log(cls)
       document.body.classList.add('bg-'+cls)
        if (mode === 'light'){
             setMode('dark')
            document.body.style.backgroundColor = '#042743'
            showAlert("Dark mode has been enabled", "success")
            document.title = 'TextUtils - Dark Mode';
        }else{
           setMode('light')
            document.body.style.backgroundColor = 'white'
            showAlert("Light mode has been enabled", "success")
            document.title = 'TextUtils - Light Mode';
        }

    }
  return (
      <>
        <Router>
        <Navbar title="TextUtils" 
        about="About textUtils"
         mode ={mode}
          toggleMode ={togglemode}/>

          {/*<Navbar/>*/}
          <Alert alert={alert}/>

          <div className="container my-3">

        <Routes>
      <Route
      exact path="/about"
        element={<About />}
      />

      <Route
        exact path="/"
        element={
          <TextForm
            heading="Enter the text to analyze below"
            mode={mode}
            showAlert={showAlert}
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
