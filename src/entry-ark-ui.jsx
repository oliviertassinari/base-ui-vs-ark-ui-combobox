import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ArkUICombobox from './ArkUICombobox.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ArkUICombobox />
  </StrictMode>,
)
