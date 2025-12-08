
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom";
import AppContextProvider from './context/AppContext.jsx';

// const basename = import.meta.env.MODE === "production" ? "/BookMyDoc" : "/";

createRoot(document.getElementById('root')).render(
    // <BrowserRouter basename={basename}>
    <BrowserRouter>
    <AppContextProvider>
            <App />

    </AppContextProvider>
    </BrowserRouter>
)
