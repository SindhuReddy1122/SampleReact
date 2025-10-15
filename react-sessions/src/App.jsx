// function App()
// {
//     return(
//         <div>
//             <h1>Welcome</h1>
//             <p>{10}</p>
//             <p>{10+20}</p>
//         </div>
//     )









//import React,{ useState } from "react"; 

// }
// export default App;





// Arrow function
// const App=()=>{
//     return(
//         <div>
//             <p>App COMPONENT</p>
//         </div>
//     )
// }
// export default App;





// function One()
// {
//     console.log("one");
//     return(
//          <Two/>
//     )
// }
// function Two()
// {
//     console.log("two");

// }
// export default One;





// function One()
// {
//     //console.log("one");
//     const data="hi";

//     return(
//          <Two propname={data}/>
//     )
// }
// function Two(props)
// {
//     //console.log("two");
//     console.log(props.propname);
//     return(
//         <div>
//              <h1>{}</h1>
//     <p>{props.propname}</p>
//         </div>
//     )

// }
// export default One;






// //States Example
// import React,{useState} from "react";
// //console.log(React)
// function One()

// {
//     var initial=0;
//     const[count,setCount]=useState(initial);
//     console.log(count);   

//     function incr()
//     {
//         setCount(count+1)

//     }
//      function decr()
//     {
//          setCount(count-1)
//     }
//      function reset()
//     {
//          setCount(0)
//     }
//     return(
//         <div>
//             <p>count is:::::{count}</p>
//             <button onClick={incr} >INCR</button>
//             <button onClick={decr}>DECR</button>
//             <button onClick={reset}>RESET</button>

//         </div>
//     )

// }
// export default One;






// // // // useRef 
// // //To check data in input box
//  import react,{ useRef } from "react";
// const App=()=>{
//     const access=useRef();
//         // console.log(access);
//         // console.log(access.current);

//     const handle=()=>{
//         // console.log(access);
//         console.log(access.current.value);
//         access.current.style.color ="crimson";
//         access.current.value=""

//     }

//     return(
//         <div>
//             <h1 ref={access}>welcome</h1>
//             <input type="text" ref={access}/>

//             <button onClick={handle}>Access</button>

//         </div>
//     )
// }
// export default App;




// import react,{ useRef } from "react";
// const App=()=>{
//     const access=useRef();
//         // console.log(access);
//         // console.log(access.current);

//     const handle=()=>{
//         // console.log(access);
//         console.log(access.current);
//         access.current.style.color ="crimson";


//     }

//     return(
//         <div>
//             <h1 ref={access}>welcome</h1>

//             <button onClick={handle}>Access</button>

//         </div>
//     )
// }
// export default App;





//forwardFRef




// //Controlled Components

// import { useState } from "react";
// const App=()=>
// {
//     const[name,setName]=useState("");

//     return(
//         <div>
//             <input type="text" 
//                    value={name}
//                 //    onChange={(e)=>{setName(e.target.value)}}/>
//                     onChange={(e)=>{
//                         const res=e.target.value;
//                         setName(res);
//                     }}/>

//             <h3>Name:{name}</h3>      
//             <button onClick={(e)=>{console.log(e)}}>Access</button>

//         </div>

//     )
// }
// export default App;






// // //unControlled Components

// import { useRef } from "react";
// const App=()=>{
//     const final=useRef();
//     const handle=()=>{
//         console.log(final.current.value)
//     }
//     return(
//         <div>
//             <input type="text" ref={final}/>
//             <button onClick={handle} >Access</button>
//             <h4>Name:{final?.current?.value}</h4>
//         </div>

//     )
// }
// export default App;








//////useCallback()
import { useCallback, useEffect, useState } from "react";

const App = () => {
    const [count, setCount] = useState(0);
    // function demo()
    // {
    //     console.log("demo");

    // }
    // useEffect(()=>{
    //     demo();

    // },[demo]);
    const demo = useCallback(() => {
        console.log(demo);


    }, [])
    return (
        <>
            <h1>APP</h1>
            <h1>COUNT:{count}</h1>
            <button onClick={() => { setCount(count + 1) }}>INCR</button>
        </>
    )
}
export default App;