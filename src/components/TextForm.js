import React, {useState} from 'react'
let recognition;

if (typeof window !== 'undefined') {
  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognitionAPI && !recognition) {
    recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.lang = 'en-IN'; // Optional for Indian English
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
  }
}

export default function TextForm(props) {
    const handleUpClick = () => {
        //console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase!","success");
    }
    const handleLoClick = () => {
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase!","success");
    }
    
    const handleClearClick = () => {
        let newText = '';
        setText(newText)
        props.showAlert("Text cleared!","success");
    }

    const handleOnChange = (event) => {
        console.log("On Changed");
        setText(event.target.value);
    }

    const handleCopy = () => {
    navigator.clipboard.writeText(text);
    console.log("Text copied to clipboard");
    props.showAlert("Copied to clipboard!","success");
    document.title = 'TextUtils - Text copied';
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/\s+/);
    setText(newText.join(" "));
    props.showAlert("Extra spaces removed!","success");
  };

  const handleSpeak = () => {
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    msg.lang = 'en-IN';
    window.speechSynthesis.speak(msg);
    props.showAlert("Speaking text...", "success");
};

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = 'en-IN';
recognition.interimResults = false;
recognition.maxAlternatives = 1;


const handleListen = () => {
  recognition.start();
  props.showAlert("Listening... speak now!", "success");

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setText(prevText => prevText + " " + transcript);
    props.showAlert("Speech converted to text!", "success");
  };

  recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    props.showAlert("Error during speech recognition", "danger");
  };
};




const handleVoiceCommand = () => {
  if (!recognition) {
    props.showAlert("Speech Recognition not supported!", "danger");
    return;
  }

  recognition.start();
  props.showAlert("Listening for a command...", "success");

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase();
    props.showAlert(`Heard: "${command}"`, "info");

    if (command.includes("clear text")) {
  handleClearClick();
} else if (command.includes("uppercase") || command.includes("convert to uppercase")) {
  handleUpClick();
} else if (command.includes("lowercase") || command.includes("convert to lowercase")) {
  handleLoClick();
} else if (command.includes("copy text")) {
  handleCopy();
} else if (command.includes("remove space")) {
  handleExtraSpaces();
} else {
  props.showAlert("Command not recognized!", "warning");
}

  };

  recognition.onerror = (event) => {
    console.error("Voice command error:", event.error);
    props.showAlert("Voice command failed", "danger");
  };
};



  const [text, setText] = useState('');
  //text= "new text"; // Wrong way to change the state 
  //setText("new text"); // Correct way to change the state
  return (
    <>
    <div className="container" style={{color: props.mode==='dark'?'white':'#042743'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'#042743'}} id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
        <button className="btn btn-primary mx-2" onClick={handleCopy}>Copy Text</button>
        <button className="btn btn-primary mx-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
        <button className="btn btn-primary mx-2" onClick={handleSpeak}>Speak</button>
        <button className="btn btn-primary mx-2" onClick={handleListen}>Start Speaking</button>
        <button className="btn btn-success mx-2" onClick={handleVoiceCommand}>🎙️ Voice Command</button>

    </div>
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
        <h2>Your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length}Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something in the textbox aboveto preview it here"}</p>
    </div>
    </>
  )
}
