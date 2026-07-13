import { create } from "zustand";
import axios from "axios";

axios.defaults.withCredentials = true;

const API_URL = "http://13.50.94.251:5000/api";

export const useAuthStore = create((set, get) => ({
    //initial state
    user: null,
    isLoading: false,
    error: null,
    message: null,
    fetchingUser: true,

    //functions
    signup: async (username, email, password) => {
        set({isLoading: true, message: null});

        try {
            const response = await axios.post(`${API_URL}/signup`, {
                username,
                email,
                password,
            });
            set({user: response.data.user, isLoading: false})

        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "Error Signing up. ",
            })

            throw error;
        }
    },

    signin: async (username, password) => {
        set({isLoading: true, message: null, error: null});

        try {
            const response = await axios.post(`${API_URL}/signin`, {
                username,
                password,
            });

            const {user, message} = response.data;
            set({
                user,
                message,
                isLoading: false,
            });

            return {user, message};

        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "Error Signing in. ",
            })

            throw error;
        }
    },

    fetchUser: async () => {
        
    set({ fetchingUser: true, error: null });

    try {
        const response = await axios.get(`${API_URL}/fetchuser`);

        set({
            user: response.data.user,
            fetchingUser: false,
            error: null,
        });

    } catch (error) {

        if (error.response?.status === 401) {
            set({
                user: null,
                fetchingUser: false,
                error: null,
            });

            return;
        }

        set({
            user: null,
            fetchingUser: false,
            error: error.message,
        });

        console.error(error);
    }
    },

    logout: async () => {
        set({isLoading: true, error: null, message: null})

        try {
            const response = await axios.post(`${API_URL}/signout`);
            const {message} = response.data;
            set({
                message,
                isLoading: false,
                user: null,
                error: null
            })

            return {message};
        } catch (error) {

            set({
                isLoading: false,
                error: error.response?.data?.message || "Error logging out user. ",
            })

            throw error
            
        }

    },

    addToWatchlist: async (movieId) => {

        const user = get().user;
        
        if (!user) {
            return;
        }

        const userId = user._id;

        try {
            const response = await axios.post(`${API_URL}/watchlist/add`, {
                userId,
                movieId,
            });

            set({
                user: {
                    ...user,
                    watchlist: response.data.watchlist,
                },
            })
            
        } catch (error) {
            set({
                error: error.response?.data?.message || "Couldn't add movie to watchlist. ",
            });

            throw error;
        }


    },
    removeFromWatchlist: async (movieId) => {

        const user = get().user;
        
        if (!user) {
            return;
        }

        const userId = user._id;

        try {
            const response = await axios.post(`${API_URL}/watchlist/remove`, {
                userId,
                movieId,
            });

            set({
                user: {
                    ...user,
                    watchlist: response.data.watchlist,
                },
            })
            
        } catch (error) {
            set({
                error: error.response?.data?.message || "Couldn't remove movie from the  watchlist. ",
            });

            throw error;
        }


    }

}));

