import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import Index from './Index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Index />
  </StrictMode>,
)
