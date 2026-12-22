import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './Components/ThemeContext.jsx'
import { LocationProvider } from './Components/Context.jsx'

createRoot(document.getElementById('root')).render(

  <LocationProvider >
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </LocationProvider>
)
