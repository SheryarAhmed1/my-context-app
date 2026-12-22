import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './ThemeContext.jsx'
import { LocationProvider } from './Context.jsx'

createRoot(document.getElementById('root')).render(

  <LocationProvider>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </LocationProvider>
)
