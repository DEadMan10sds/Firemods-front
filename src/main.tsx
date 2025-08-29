import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { NavbarDrawer } from '@/components/Navbar/Navbar.tsx'
import { Button } from '@/components/ui/button.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Button>Hello there</Button>
    <NavbarDrawer></NavbarDrawer>
  </StrictMode>,
)
