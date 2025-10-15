// const Two=()=>{
//     return(
//         <div>
//             <h1>This is TWO component</h1>
//         </div>
//     )
// }
// export default Two;





// //Props
// const Two = (props) => {
//     console.log(props);
//     console.log(props.passingData);
    

//     return(
//         <div>
//             <h1>This is TWO component</h1>
//             <p>Accessing data fron One component:::{props.passingData}</p>
//         </div>

//     )

// }
// export default Two;



// const Two=(sindhu)=>{
//     // console.log(sindhu);
//      console.log(sindhu.propname);
    
//     return(
//         <div>
//             <h1>Two component</h1>
//             <p>Acessing data from One component sindhu age is:::{sindhu.propname.age}</p>

//         </div>
//     )

// }
// export default Two;



// // //React forwardref 
// import React,{forwardRef} from "react";

// const Two=React.forwardRef((props,sindhu)=>{
//     console.log(props);
//     // console.log(sindhu)
//     return(
//         <div>
//             <h1>Two.....{props.demo}</h1>
//             {/* <h5 ref={ref}>Accesing another component</h5> */}
//              <input type="text" ref={sindhu}></input>
//         </div>
//     )
// })   
 
// export default Two;

//React forwardref syntax
// 1.const res=React.forwardRef(function);

//2. const res=React.forwardRef(function({}=>

// ));

// 3.const res=React.forwardRef({porps,ref}=>{
//  }
//  )




// //props Drilling
// import Three from "./Three";
// const Two=(props)=>{
//     //console.log(props);

//     return(
//         <div>
//             <h1>Two.......{props.propsname}</h1>
//             {/* <Three propsname={props.propsname} /> */}
//         </div>

//     )
// }
// export default Two;






// import Hoc from './Hoc'
// const Two=(props)=>{
//     console.log(props);

//     return(
//         <>
//         <p>Two....</p>
//         <p>sal:{props.demo}</p>
//         </>

//     )    
// }
// export default Hoc(Two);






// // //Prop-Types
// import proptypes from 'prop-types'
// const Two=(props)=>{
//     console.log(props);
    
//     return(
//         <>
//         <h1>Two</h1>
//         <p>Name:{props.demo}</p>
//         <p>Age:{props.age}</p>
//         </>
//     )
// }
// Two.propTypes={
//     demo:proptypes.string,
//     age:proptypes.number.isRequired
    

// }
// export default Two;




// ////Create Props
// import ReactDOM from 'react-dom';
// const Two=()=>{
//     return ReactDOM.createPortal(
//     <>
//     <h1>Two</h1>
//     </>,document.getElementById("add")
// )
// }
// export default Two;


////const root=ReactDOM.createPortal(1.jsx, 2.place ordering)






// // // //Custom Hook
// import useCustom from "./useCustom";
// const Two=()=>{
//     const data=useCustom();
//    // console.log(data);
//     return(
//     <>
//     <h1>Two</h1>
//     </>
//     )

// }
// export default Two;