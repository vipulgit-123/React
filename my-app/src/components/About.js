import React, {useState} from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function About(props) {

    const [myStyle, setMyStyle] =useState({
        color:'#042743',
        backgroundColor: 'white'
    })
    const [btntext, setBtnText] = useState("Dark Mode")

    const handleDark =() =>{
        console.log("Dark Mode On" + myStyle)
        if (myStyle.color ==='white'){
            setMyStyle(
                {
                    color: '#042743',
                    // backgroundColor: 'rgb(36 74 104)'
                    backgroundColor: 'white'
                })
            setBtnText("Dark Mode")

        }else {
            setMyStyle(
                {
                    color: 'white',
                    backgroundColor: '#042743'
                })
            setBtnText("Light Mode")
        }
    }

  return (
      <div className='container' style={{color: props.mode ==='dark'?'white':'#042743'}}>
          <h1 className="my-3">About Us</h1>
          <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                      <button className="accordion-button" type="button" style={myStyle} data-bs-toggle="collapse"
                              data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne"  >
                         <strong> Analyze Your Text</strong>
                      </button>
                  </h2>
                  <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne"
                       data-bs-parent="#accordionExample" >
                      <div className="accordion-body" style={myStyle}>
                          TextUtils gives you a way to analyze your tet quickly and efficiently. Be it word count, character count.
                      </div>
                  </div>
              </div>
              <div className="accordion-item" style={myStyle}>
                  <h2 className="accordion-header" id="headingTwo">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                              data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style={myStyle} >
                         <strong> Free To Use</strong>

                      </button>
                  </h2>
                  <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo"
                       data-bs-parent="#accordionExample">
                      <div className="accordion-body" style={myStyle}>
                        TextUtils is a free character counter tool that provides instant character count & word count statistics for a given text.
                          TextUtils reports the number of words and characters. Thus it is suitable for writing text with word / character limit.
                      </div>
                  </div>
              </div>
              <div className="accordion-item" style={myStyle}>
                  <h2 className="accordion-header" id="headingThree">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                              data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style={myStyle} >
                          <strong> Browser Compatible</strong>
                      </button>
                  </h2>
                  <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree"
                       data-bs-parent="#accordionExample">
                      <div className="accordion-body" style={myStyle} >
                        This word counter software works in any web browsers such as Chrome, FireFox, Internet Explorer, Safari, Opera.
                          It suits to count characters in facebook, blogs, books, excel document, pdf document, essays, etc.
                      </div>
                  </div>
              </div>
          </div>
          <div className="container my-3 my-2">
          <button type="button" className="btn btn-primary" onClick={handleDark} > {btntext}</button>
          </div>
      </div>
  )
}
