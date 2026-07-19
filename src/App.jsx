import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [rgb1, setRGB1] = useState(0);
  const [rgb2, setRGB2] = useState(0);
  const [rgb3, setRGB3] = useState(0);
  const [enableHexColor,setEnableHexColor]=useState(false);
  const [hexColor, setHexColor] = useState(null);
  const generateRGBColor = () => {
    setEnableHexColor(false)
    setRGB1(Math.floor(Math.random() * 256));
    setRGB2(Math.floor(Math.random() * 256));
    setRGB3(Math.floor(Math.random() * 256));
  };

  const generateHexColor = () => {
    setEnableHexColor(true)
    let hexColor = "";
    for (let i = 1; i <= 6; i++) {
      let colorStr = "0123456789abcdef";
      let ran = Math.floor(Math.random() * colorStr.length);
      hexColor += colorStr[ran];
    }
    setHexColor(hexColor);
  };

  return (
    <>
    <body style={{backgroundColor: enableHexColor ? `#${hexColor}`:`rgb(${rgb1},${rgb2},${rgb3})` }}>
      
    </body>
      <button
        
        onClick={generateRGBColor}
      >
        Generate Random RGB Colors
      </button>
      <div style={{ fontSize:'30px' ,color:'white'}}>
        {
          enableHexColor ?`#${hexColor}` : `rgb(${rgb1},${rgb2},${rgb3})`
        }
      </div>
      <button  onClick={generateHexColor}>
        Generate Random Hex Colors
      </button>
    </>
  );
}

export default App;
