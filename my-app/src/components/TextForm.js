import React, {useState} from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function TextForm(props) {

 const [text,setText]  = useState('')


const handleUPCLick = () =>{
    console.log("UpperCase was Clicked: " +text)
    let newText =text.toUpperCase()
    setText(newText)
    props.showAlert("Converted to Upper case","success")
};
 const handleLOWCLick = () =>{
    console.log("LowerCase was Clicked: " +text)
    let newText =text.toLowerCase()
    setText(newText)
     props.showAlert("Converted to Lower case","success")
};
 const handleClearClick = () =>{
    console.log("Text Cleared " +text)
    let newText =''
    setText(newText)
     props.showAlert("Text Cleared","success")
};

const handleOnChange = (event)=>{
    console.log("On change")
    setText(event.target.value)
};

const handleSpeak = ()=>{
    console.log("Text Speak")
      let msg = new SpeechSynthesisUtterance();
      msg.text = text;
      window.speechSynthesis.speak(msg)
    props.showAlert("text has Spoken","success")
};

const CancelSpeak = () => {
    console.log("STOP Speak")
  speechSynthesis.cancel()
    props.showAlert("Speaking has been Stopped","success")
}

const handleCapatilize = () => {
    console.log("Handle Capitalize")
    let newText = text.split("").map(el=>el.charAt(0).toUpperCase() + el.slice(1)).join("")
    setText(newText)
    props.showAlert("Capitalized successfully","success")
}

const handleCopy = () =>{
    console.log("copy")
    const text = document.getElementById("mybox")
    text.select()
    navigator.clipboard.writeText(text.value)
    // console.log(navigator.clipboard.writeText(text.value))
       console.log("Text copied successfully!");
    props.showAlert("Text copied successfully","success")

}

const handleExtraSpaces = () =>{
    let newText = text.split(/[ ]+/)
    setText(newText.join(" "))
     console.log("Spaces removes successfully!");
    props.showAlert("Space removes successfully","success")
}

    // text = "new text"  // wrong way to change the state.
    // setText("Changing the value of text")  // right way to changing the state

  return (
      <>
       <div className="container" style={{color:props.mode === 'dark'?'white':'#042743'}}>
           <h1 className='my-2'>{props.heading} </h1>
          <div className="mb-3">
            <textarea className="form-control"
                      value={text}
                      onChange={handleOnChange}
                      style={{backgroundColor: props.mode === 'dark'?'#13466e':'white', color:props.mode === 'dark'?'white':'#042743'}}
                      id="mybox" rows="8">
            </textarea>
      </div>
      <button disabled={text.length===0} className="btn btn-primary mx-2 my-2"
              onClick={handleUPCLick} >
          Upper Case
      </button>
           <button disabled={text.length===0} className="btn btn-primary mx-2 my-2"
              onClick={handleLOWCLick} >
          Lower Case
      </button>
           <button disabled={text.length===0} className="btn btn-primary mx-2 my-2"
              onClick={handleClearClick} >
          Clear Text
      </button>
            <button disabled={text.length===0} type="submit" className="btn btn-warning mx-2 my-2"
              onClick={handleSpeak} >
          Speak Text
      </button>
            <button disabled={text.length===0} type="submit" className="btn btn-danger mx-2 my-2"
              onClick={CancelSpeak} >
          Stop
      </button>
           <button disabled={text.length===0} type="submit" className="btn btn-warning mx-2 my-2"
              onClick={handleCapatilize} >
          Capatilize
      </button>
           <button disabled={text.length===0} type="submit" className="btn btn-success mx-2 my-2"
              onClick={handleCopy} >
          Copy
      </button>
           <button disabled={text.length===0} type="submit" className="btn btn-success mx-2 my-2"
              onClick={handleExtraSpaces} >
         ExtraSpaces
      </button>
       </div>
      <div className="container my-3" style={{color: props.mode === 'dark'?'white':'#042743'}}>
          <h2>
              Your Text Summary
          </h2>
          <p>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length} words and {text.length} characters </p>
          {/*{text.split(" ").filter((element)=>{return element.length!==0}).length}*/}
          <p>{0.008 * text.split(/\s+/).filter((element)=>{return element.length!==0}).length} Minutes for read</p>
          <h2>Preview</h2>
          <p>{text.length>0?text:"Nothing to preview!"}</p>
      </div>
    </>
  )
}
