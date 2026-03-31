import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'

import { TooltipProvider } from "@/components/ui/tooltip";
import Profile from './pages/profile';
import Login from './pages/auth/login';
import Register from './pages/auth/register';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>
      <Register />
    </TooltipProvider>
  </StrictMode>,
)
