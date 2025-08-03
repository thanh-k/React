import axios from "axios";
const httpAxios = axios.create({
    baseURL: 'http://localhost/PHPAPI/', // URL gốc của API PHP
    headers: {
        'Content-Type': 'application/json',
    },
});
// Cấu hình Interceptor cho mọi RESPONSE
httpAxios.interceptors.response.use(
    function (response) {
        return response.data;
    }, 
    function (error) {
        return Promise.reject(error);
    }
);
export default httpAxios;
