import { createStore } from "redux"

const obj = {
    balance: 1000,
    fullName: "Sindhu",
    phoneNum: "123839830" 

}

//reducer function
//accepts two parameters,1.current state,2.action-is a function, return a new state (or) data
//reducer function 1st parameter holds the current data, 2nd parameter gives the new data,how means
//  if we put some condition in dispatch() method , that condition and condition in action matches 
// then that updated data will go to state, then we can access the state(dispatch-> action ki isthe-> 
// action condition update chesi state ki isthundhi like this action returns a new state , manam state
//  ni access chesthe new data update avthundhi)
//dispatch() condition check to the action condition
// dispacth==action
// 10==10
// stored in new data means update the state
//based on dispatch condition, and then check the action function, then return new state


function redFunc(state = obj, action) {
    //return a new function
    console.log(action.type);
    // action={
    //     type:"updatedBal",
    //      payload:1000
    // }
    switch (action.type)//deposit
    {
        case "updatedBal": return {...state, balance: action.payload};
        case "updatedFullName": return {...state, fullName:action.payload};   
        case "updatedPhNumber": return {...state, phoneNum:action.payload};  

        default: return state;

    }


}
// no need to call explicitly, call to implicitly by displach() method
//dispatch() method call to redfunc implicitly calling
// dispatch() method calling redfunc-2nd parameter(action)
// To update/install anything will use dispatch() method
//based on condition return new state

const root = createStore(redFunc);
console.log(root);
root.dispatch({ type: "updatedBal", payload: 20000 });
root.dispatch({ type: "updatedName", payload: "yughy" });
root.dispatch({ type: "updatedPhNumber", payload: "344499d580" });
export default root;
