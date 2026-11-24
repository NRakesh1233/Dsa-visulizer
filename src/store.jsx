
import { configureStore } from "@reduxjs/toolkit"
import array_reducer from   "./slicers/array_slicer"

export default configureStore({

reducer:array_reducer
    
})