import axios from "axios";



//export const SERVER = "http://192.168.0.0/public/api/";

export const SERVER = "http://127.0.0.1:8000/api/";
const api = axios.create({
    baseURL : SERVER
});

export default api;
