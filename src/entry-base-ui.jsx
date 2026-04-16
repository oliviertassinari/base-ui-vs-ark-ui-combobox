import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BaseUICombobox from './BaseUICombobox.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BaseUICombobox />
  </StrictMode>,
)
