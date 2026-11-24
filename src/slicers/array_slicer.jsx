
import { createSlice } from "@reduxjs/toolkit"

 const Array_slicer=createSlice({

   name:"array_slicer" ,
   initialState:{
    arrays:[],
    sizes:0

   },
   reducers:{
    save:(state,action)=>{
       state.arrays.push(action.payload)
        state.sizes=state.arrays.length
    }
   }


})

export  const {save}= Array_slicer.actions
export default Array_slicer.reducer