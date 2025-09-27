
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice.js"
import messageReducer from "./messageSlice.js"
import socketReducer from "./socketSlice.js"
import { 
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
 } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
const persistConfig = {
  key: 'root',
  storage,
}

const rootReducer = combineReducers({
       user:userReducer,
       message:messageReducer,
       socket:socketReducer
    })

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
    reducer: persistedReducer,
    middleware:(getDefaultMiddleware)=>
    getDefaultMiddleware({
        serializableCheck:{
            ignoreActions:[FLUSH,REHYDRATE, PAUSE, PERSIST, PURGE,REGISTER],
        }
    })
});
export default store;


// import { configureStore } from "@reduxjs/toolkit";
// import userReducer from "./userSlice.js";
// import messageReducer from "./messageSlice.js";

// const store = configureStore({
//   reducer: {
//     user: userReducer,
//     message: messageReducer,
//   },
// });

// export default store;
