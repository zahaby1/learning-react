
import axios from "axios";
import store from "../store/store.jsx";
import { changeLoader } from "../store/action/action.jsx";


const axiosInstance = axios.create({
  baseURL: "https://fakestoreapi.com/",
});

// Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        store.dispatch(changeLoader(true)) 
        console.log("onloader");
            
          return config;
    },

  (error) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    store.dispatch(changeLoader(false))  
    return response
},

  (error) => {
    // مثال: لو السيرفر رجّع 401
    if (error.response?.status === 401) {
      console.log("Unauthorized! Redirecting to login...");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
