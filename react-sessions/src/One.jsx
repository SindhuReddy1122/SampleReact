// import Two from "./two.jsx";

//import { useMemo, useState } from "react";










// import Two from "./two";

//import { useState } from "react";

// const One=()=>{
//     return(
//         <div>
//             <h1>This is ONE component</h1>
//             <Two/>
//         </div>
//     )
// }
// export default One;




// // ONE component data sending to TWO component data
// import Two from "./two.jsx";
// const One=() => {
//     return(
//         <div>
//             <h1>This is ONE Component</h1>
//             <Two passingData="One component data accessing Two component"/>
//             <p>Comeback to One component</p>
//         </div>
//     )

// }
// export default One;



// import Two from "./two.jsx";
// const One=()=>{
//     var obj={name:"sindhu", age:20}
//     return(
//         <div>
//             <h1>One component</h1>
//             <Two propname={obj}/>
//             <p>back to One component</p>

//         </div>
//     )

// }
// export default One;








// function One()
// {
//     var access=0;
//     const[count,setCount]=useState(access);
//     console.log(count);
//     const incr=()=>{
//         setCount(count+1);
//     }
//     return(
//         <div>
//             <p>count:::::{count}</p>
//             <button onClick={incr}>INCR</button>

//         </div>


//     )

// }
// export default One;



// import react,{ useRef } from "react";
// import Two from "./Two"
// const One=()=>{
//     const access=useRef();
//     const handle=()=>{
//         // console.log(access.current.innerText);
//           console.log(access.current.value);

//     }
//     return(
//         <div>
//             <h1>One</h1>
//             <Two demo={"Welcome"} ref={access}/>
//             <button onClick={handle}>Access</button>

//         </div>

//     )
// }
// export default One;






//API CONTEXT
// import { createContext } from 'react';
// //import Two from './Two.jsx'
// import Three from './Three.jsx';

// export const Pass=createContext();
// // console.log(Pass);
// // console.log(typeof(Pass));


// const One=()=>{

//     //const Sindhu=1000;

//     return(
//         <div>
//             <h1>One</h1>
//             {/* <Two propsname={Sindhu}/> */}
//             <Pass.Provider value={"welcome"}>
//                 <Three/>

//             </Pass.Provider>
//         </div>

//     )
// }
// export default One;




// //Conditional Rendering
//import Login from "./Login";
//import Logout from "./Logout";
// const One=()=>{
//     const res=window.navigator.onLine;
//     console.log(res)

//     return(
//         <>
//         <p>One Component</p>      
//         {
//             res?<Login/>:<Logout/>
//         }
//         </>
//     )
// }
// export default One;




// // //Higher Order Component

// import Hoc from "./Hoc";
// const One=(props)=>{
//     console.log(props);

//     return(
//         <>
//         <p>One component</p>     
//         <p>Accessing:{props.demo}</p>   
//         </>

//     )    
// }
// export default Hoc(One);



// // //Fetch method using API
// import React,{ useEffect } from "react";

// const One=()=>{
//     useEffect(()=>{
//         Api();

//     },[]);
//     async function Api()
//     {
//         const res = await fetch("https://fakestoreapi.com/products",{method:'post', body:JSON.stringify({name:"sindhu"})})

//         .then((res)=>{res.json()})
//         .then((data)=>{
//             console.log(data);

//         })
//     }
//     return(
//         <>
//         <h1>One Component</h1>
//         </>
//     )
// }
// export default One;



// // // //Axios
// import { useEffect } from "react";
// import axios from 'axios'
// const One=()=>{
//     useEffect(()=>{
//         Api();

//     },[]);
//     async function Api()
//     {
//         try{

//        const res= await axios.get("https://fakestoreapi.com/products");
//        console.log(res.data)

//     //  const res= await axios.post("https://fakestoreapi.com/products",{name:"sindhu"});
//     //    console.log(res.data)

//     //  const res= await axios.put("https://fakestoreapi.com/products/1",{title:"yughy"});
//     //    console.log(res.data)

//     // const res= await axios.delete("https://fakestoreapi.com/products/1");
//     //    console.log(res.data)

//         }
//         catch(error)
//         {
//             console.log(error);

//         }

//     }
//     return(
//         <>
//         <h1>One Component</h1>
//         </>
//     )
// }
// export default One;



// // // propTypes
// import Two from "./Two";
// const One=()=>{
//     return(
//         <>
//         <h1>One</h1>
//         <Two demo={"sindhu"} age={"20"}/>

//         </>
//     )
// }
// export default One;



// // // In-line CSS
// const One=()=>{
//     return(
//         <>
//         <h1 style={{color:'red'}}>APP</h1>
//         <h1 style={{marginTop:"200px"}}>APP</h1>
//         </>
//     )

// }
// export default One





// //Global CSS
// import './all.css'
// const One=()=>{
//     return(
//         <>
//         <h1>APP</h1>

//         </>
//     )

// }
// export default One




// // // // Lists 
// const One=()=>{
//     const arr=[10,20,30]
//     return(
//         <>
//         <h1>APP</h1>
//         {
//             arr.map((value)=>{

//                 console.log(value)
//             })
//         }

//         </>
//     )
// }
// export default One



// // // // Keys 
// const One=()=>{
//     const arr=[10,20,30]
//     return(
//         <>
//         <h1>APP</h1>
//         {
//             arr.map((value,index)=>{
//                return(
//                 <li key={index}>{value}</li>
//                )

//             })
//         }

//         </>
//     )
// }
// export default One





// // //Create Props

// import Two from './Two';
// const One=()=>{
//     return(
//         <>
//         <h1>One</h1>
//         <Two/>
//         </>
//     )
// }
// export default One;




// // // //Custom Hook
// import Two from "./Two";
// import useCustom from "./useCustom";

// // console.log(useCustom);
// const One = () => {
//    const data = useCustom();
//     console.log(data);

//     return(
//         <>
//         <h1>One</h1>

//         {
//             data.map((value,index)=>{
//                 return(
//                     <>
//                     <li style={{listStyle:'none'}}>
//                         {value.price}
//                     </li>
//                     </>
//                 )

//             })
//         }       
//         </>
//     );
// };
// export default One;



// // // // useMemo()
// const One = () => {
//     const [count, setCount] = useState(0);
//     // function sum(a,b)
//     // {
//     //     console.log(a+b)

//     // }
//     // sum(10,20)
//     var num1 = 10;
//     var num2 = 20;
//     var sum = useMemo(() => {
//         console.log("Sum is:" + (num1 + num2));
//         return num1 + num2;

//     }, [num1, num2]);
//     return (
//         <>
//             <h1>APP</h1>
//             <p>Count:{count}</p>
//             <h1>SUM:{sum}</h1>
//             <button onClick={() => { setCount(count + 1) }}>INCR</button>
//         </>
//     )
// }
// export default One;




// //////Browser Routing
// import {BrowserRouter,Routes, Route, Link} from 'react-router-dom'
// import Home from './Home';
// import Logout from './Logout';
// import Login from "./Login";

// const About=()=>
// {
//     return(
//         <>
//         <h1>This is About Component</h1>
//         </>
//     )
// }

// const Nodata=()=>
// {
//     return(
//         <>
//         <pre>Can't reach the page</pre>
//         </>
//     )
// }
// const One=()=>{
//     return(
//         <BrowserRouter >
//         <nav style={{display:'flex', justifyContent: "center", justifyContent:"space-around", backgroundColor:"yellow"}}>
//             <Link to="/">Home</Link>
//             <Link to="about">About</Link>
//             <Link to="nodata">Nodata</Link>
//             <Link to="login">Login</Link>
//             <Link to="logout">Logout</Link>
//         </nav>

//         <Routes>
//            <Route path="/" element={<Home/>}/>
//            <Route path="/about" element={<About/>}/>
//            <Route path="/nodata" element={<Nodata/>}/>
//            <Route path="/login" element={<Login/>}/>
//            <Route path="/logout" element={<Logout/>}/>
//         </Routes>
//         </BrowserRouter>
//     )

// }
// export default One;



// {/* <>
// <Link to="/">Home</Link>
// <Link to="login">Login</Link>

// <Route path="/" element={<Home/>}/>
// <Route path="about" element={<About/>}/>
// <Route path="login" element={<Login/>}/>
// <Route path="logout" element={<Logout/>}/>

// </> */}








// //////Lazy loading with conditional rendering

// import { lazy, Suspense, useState } from 'react';
// const Login=lazy(()=> import('./Login'));
// const Logout=lazy(()=> import('./Logout'));

// const One=()=>{
//     const[count, setCount]=useState(false);
//     return(
//         <>
//         <h1>One</h1>
//         <button onClick={()=>setCount(true)}>CLICK</button>
//         {
//             count==true && (
//                     <Suspense>
//                         <Login/>
//                         <Logout/>
//                     </Suspense>
//             )
//         }
//         </>
//     )

// }
// export default One;






// //////Lazy loading with routing


// import { lazy, Suspense} from "react";
// import { BrowserRouter, Route, Routes, Link} from 'react-router-dom';

// const Login = lazy(() => import('./Login'));
// const Logout = lazy(() => import('./Logout'));
// const Home = lazy(() => import('./Home'));
// // const nav=()=>
// // {
// //     return (
// //         <div>
// //             <Link to='/'>Home</Link>
// //             <Link to='/login'>Login</Link>
// //             <Link to='/logout'>Logout</Link>
// //         </div>

// //     )

// // }

// const One = () => {
    
//     return (
//         <>
//             <h1>One</h1>
//             <BrowserRouter>
//             <Link to='/'>Home</Link>
//             <Link to='/login'>Login</Link>
//             <Link to='/logout'>Logout</Link>
//                 <Suspense fallback={"fsfsefe"} >
//                     <Routes>
//                         <Route path='/' element={<Home/>}/>
//                         <Route path='/login' element={<Login/>}/>
//                         <Route path='/logout' element={<Logout/>}/>
//                     </Routes>
//                     </Suspense>
//             </BrowserRouter>
        
        
//         </>
//     )

// }
// export default One;