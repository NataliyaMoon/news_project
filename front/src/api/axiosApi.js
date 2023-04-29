import axios from "axios";
import {apiUrl} from "../constansts/config";

const instance = axios.create({
    baseURL: apiUrl + "/api/v1"
});

export default instance;