import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './assets/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App/>
    <h1>Olá divaas </h1>
  </StrictMode>,
)
