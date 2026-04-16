import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NativeCombobox from './NativeCombobox.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NativeCombobox />
  </StrictMode>,
)
