import axios from "axios";

export const reqResApi = axios.create({
    baseURL:"https://reqres.in/api",
    headers:{
        "x-api-key":"reqres_9808e20b00b84f7fbae3fdd037781964"
    }
})