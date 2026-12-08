import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import axios from 'axios'
import { Provider } from 'react-redux'
import { Store } from './store/Store.jsx'

axios.defaults.baseURL = "https://6b17ad87130972d84bdc3ce8.mockapi.io/api/v1"
createRoot(document.getElementById('root')).render(
  <Provider store={Store}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
)
