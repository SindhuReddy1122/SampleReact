// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();


// import React from "react";
// import reactDom,{createRoot} from "react-dom/client";
// import One from "./one.jsx";
// import App from "./app.jsx";
// var root = reactDom.createRoot(document.getElementById("root"));
// root.render(
// <App/>
// //<One/>
// )
 

//  import React from "react";
import reactDom,{createRoot} from "react-dom/client";
import root from './Store';
import {Provider} from "react-redux";
//import One from "./one.jsx";
// import App from './App.jsx'
// import One from "./One";
// import Two from "./Two";
//import User1 from "./User1";


var root = reactDom.createRoot(document.getElementById("root"));
root.render(
    // <div>
    //    {/* <One/> */}
    //    {/* <app/> */}
    //    {/* <App/> */}
    //    {/* <Two/> */}
    //    {/* <User1/> */}
       
    // </div>
    <Provider>
        
    </Provider>

)
 
 