import axios from "axios";
import { useLoadingStore } from "./stores/loading";

const api = axios.create({
    baseURL: import.meta.env.VITE_FLIGHT_BOOKING_APP
});


api.interceptors.request.use(

    (config) => {

        const loadingStore = useLoadingStore();

        loadingStore.startLoading();

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {

        const loadingStore = useLoadingStore();

        loadingStore.stopLoading();

        return Promise.reject(error);
    }
);


api.interceptors.response.use(

    (response) => {

        const loadingStore = useLoadingStore();

        loadingStore.stopLoading();

        return response;
    },

    (error) => {

        const loadingStore = useLoadingStore();

        loadingStore.stopLoading();

        return Promise.reject(error);
    }
);

export default api;