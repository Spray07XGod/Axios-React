// import React from 'react'
// import './Tgl.css'
// const Tgl = () => {
//   return (
//     <>
//         <div>
//       <h2 style={{color: 'red'}}>Tgl Component Works!</h2>
//       <div style={{
//         width: '60px', 
//         height: '30px', 
//         backgroundColor: 'gray', 
//         borderRadius: '15px'
//       }}>
//         Test Toggle
//       </div>
//     </div>
//     </>
//   )
// }

// export default Tgl





import React, { useState } from 'react';
import './Tgl.css';

const Tgl = () => {
  const [isOn, setIsOn] = useState(false);

  const toggleSwitch = () => {
    setIsOn(!isOn);
  };

  return (
    <div className="container">
      <h2 className="title">Toggle Switch</h2>
      <div 
        className={`bar ${isOn ? 'on' : 'off'}`}
        onClick={toggleSwitch}
      >
        <span className="circle"></span>
      </div>
      <p className="status">Status: {isOn ? 'ON' : 'OFF'}</p>
    </div>
  );
};

export default Tgl;
