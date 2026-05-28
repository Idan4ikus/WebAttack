import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import GridExample from './App.jsx'

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <GridExample />
  </StrictMode>,
);