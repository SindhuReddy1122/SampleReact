import axios from "axios";
import { useEffect, useState } from "react";

const useCustom=()=>{
    const [data,setData]=useState([]);
    async function Api()
    {
        const res= await axios.get('https://fakestoreapi.com/products')
        
       setData(res.data);
        //console.log(res.data);
    }
    useEffect(()=>{
        Api()
    },[])

    return data;
   
}
export default useCustom;