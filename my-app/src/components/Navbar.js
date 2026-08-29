import React from "react";
import PropTypes from 'prop-types'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link } from "react-router-dom";

function Navbar(props) {
    return(
        <>
             <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">{props.title}</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                      <li className="nav-item">
                          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                      </li>
                      <li className="nav-item">
                          <Link className="nav-link" to="/about">{props.about}</Link>
                      </li>
                  </ul>
                  <form className="d-flex" role="search">
                      <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                      <button className="btn btn-outline-success mx-2" type="submit" >Search</button>
                  </form>
                  <div className="d-flex">
                    <div className="bg-primary rounded mx-2" onClick={()=>{props.toggleMode('primary')}}
                         style={{height:'30px', width:'30px', cursor:'pointer'}}></div>
                      <div className="bg-danger rounded mx-2" onClick={()=>{props.toggleMode('danger')}}
                         style={{height:'30px', width:'30px', cursor:'pointer'}}></div>
                      <div className="bg-success rounded mx-2" onClick={()=>{props.toggleMode('success')}}
                         style={{height:'30px', width:'30px', cursor:'pointer'}}></div>
                      <div className="bg-warning rounded mx-2" onClick={()=>{props.toggleMode('warning')}}
                         style={{height:'30px', width:'30px', cursor:'pointer'}}></div>
                      <div className="bg-info rounded mx-2" onClick={()=>{props.toggleMode('info')}}
                         style={{height:'30px', width:'30px', cursor:'pointer'}}></div>
                      <div className="bg-secondary rounded mx-2" onClick={()=>{props.toggleMode('secondary')}}
                         style={{height:'30px', width:'30px', cursor:'pointer'}}></div>
                  </div>
                  <div className={`form-check form-switch text-${props.mode === 'light'?'dark':'light'}`} >
                      {/*<input className="form-check-input" onClick={()=>props.toggleMode('')} type="checkbox" id="flexSwitchCheckDefault"/>*/}
                      {/*<label className="form-check-label" htmlFor="flexSwitchCheckDefault">Dark Mode</label>*/}
                      <input className="form-check-input" onClick={() => props.toggleMode('')} type="checkbox" id="flexSwitchCheckDefault" />
                      <label className="form-check-label" htmlFor="flexSwitchCheckDefault" >
                          {props.mode === 'light' ? 'Light Mode' : 'Dark Mode'}
                      </label>
                  </div>
              </div>
          </div>
             </nav>
        </>
    )
}

Navbar.defaultProps = {
    title: 'Set title here',
    about: 'About text here'
}

Navbar.propTypes = {
    title: PropTypes.string,
    about: PropTypes.string
}


export default Navbar