/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Styles
// Fonts are handled by Vuetify and @mdi/font

// Axios configuration
import axios from 'axios'

const app = createApp(App)

// Configure axios
const axiosInstance = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        console.log('API Request:', config.method ? config.method.toUpperCase() : 'GET', config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        console.log('API Response:', response.status, response.config.url);
        return response;
    },
    (error) => {
        console.error('API Error:', error.response ? error.response.status : 'Unknown', error.response ? error.response.data : 'No data');
        return Promise.reject(error);
    }
);

// Make axios available globally
app.config.globalProperties.$axios = axiosInstance;
app.provide('$axios', axiosInstance);

registerPlugins(app)

app.mount('#app')