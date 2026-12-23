import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/brygada-1918/index.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import './styles/global.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
