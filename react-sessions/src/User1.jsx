// useEffect()







// import { type } from "@testing-library/user-event/dist/type";
// import { useState } from "react";

// import { useState } from "react";
// import User2 from "./User2";

// const User1=()=>
// {
//     const[count,setCount] = useState(0);

//     const update=()=>{
//         setCount(count+1);
//     }

//     return(
//         <>
//         <h1>User1 Component</h1>
//         <p>Count:{count}</p>
//         <button onClick={update}>Access</button>
//         <User2 propname={count}/>

       
//         </>
//     )
// }
// export default User1;





// //useEffect using fetch method example2
// import { useEffect } from "react";
// const User1=()=>{

//      useEffect(()=>{
//         //fetch(1.url, 2.()- object)
//         //const res=fetch("https://fakestoreapi.com/products",
//         // const res=fetch("https://fakestoreapi.com/products/1",//PUT method
//         const res=fetch("https://fakestoreapi.com/products/10",//DELETE method
//             {
//                 // method:'POST',
//                 // //server understands stringify only
//                 // body:JSON.stringify({
//                 //     name:"sindhu"
//                 // })

//                 // method:'PUT',
//                 // //server understands stringify only
//                 // body:({
//                 //     price:2000
//                 // })

                
//                 // method:'DELETE',


//                 // headers:{
//                 //     'content-type':'application/json'
//                 // }            

//             }

//         )
//          .then((res)=>res.json())// fetching the result and conevert to json
//          .then((data)=>{
//             console.log(data);// to check the data
             
//          })        

//      },[])

//     return(
//         <>
//         <h1>One</h1>
//         </>
//     )
// }
// export default User1;






// // //useEffect using async, await method example3
// import { useEffect, useState } from "react"
// function User1()
// {
//     const [user,setUser]=useState([])
//     async function Api()
//     {
//         try{
//          const res=await fetch("https://fakestoreapi.com/products")
//         console.log(res);
//         const data=await res.json();
//         console.log(data);
//         setUser(data);
        
//         }
//         catch(error)
//         {
//             console.log("ERROR Fetching", error);
            
//         }
        

//     }
//     useEffect(()=>{
      
        
//         Api();

// },[])

// return(
//     <>
//     <h1>User1</h1>
//     <ol>
//         {
//             user.map((value,index)=>{
//                 //render on UI
//                 return(
//                     <>
//                      <li style={{display:"flex"}}>
//                     {/* {value.title} */}
//                     <img src={value.image} style={{width:100}}/>
//                     <p>Title:{value.title}</p>
//                     <button>ADD to Cart</button>
                    
//                 </li>
//                     </>
//                 )
               
                
//             })

//         }
//     </ol>
//     </>
// )
// }
// export default User1;












// useState
// const User1=()=>{

//     const [name,setName]=useState();
    

//     const handle=(e)=>{
//         e.preventDefault();


//         console.log(name);
        
//     }

//     return(
//         <>
//         <h1>User1 Component</h1>
//         <form>
//             <input type="text"
//                value={name}
//                onChange={(e)=>{const res =e.target.value
//                               setName(res)
//                }
                                   
//             }></input>
           
        
//         <button onClick={handle}>Submit</button>
//         </form>
        
//         </>
//     )
// }
// export default User1;

















// //useReducer Example1

// import { useReducer } from "react";
// // useReducer(reducerFunction. initial)


// const count =0;
// function reducerFunction(state, action)
// {
//     switch(action,type)
//     {
//         case 'innerFunction'
//     }

// }
// const [access, dispatch]=useReducer(reducerFunction,count);
// console.log(access);
// dispatch()





// // //useReducer Example 2
// import { useReducer, useState } from "react";
// const User1=()=>{
//     const initial =0;
//     function reduceFunc(state,action)
//     {
//         console.log("State",state);
//         console.log("Action",action);

//         switch(action){
//             case 'incr': return state + 1;
//             case 'decr': return state - 1;
//             case 'reset': return 0;
//             default: return state;

//         }
       
//     }
//     const[access,dispatch]=useReducer(reduceFunc,initial);

//     const[count,setCount]=useState();

//     return(
//         <>
//         <h1>COUNT:{access}</h1>
//         <button onClick={()=>{dispatch('incr')}}>INCR</button>
//         <button onClick={()=>{dispatch('decr')}}>DECR</button>
//         <button onClick={()=>{dispatch('reset')}}>RESET</button>
//         </>
//     )
// }
// export default User1;










//Axios









