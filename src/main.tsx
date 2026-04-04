import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'

import { TooltipProvider } from "@/components/ui/tooltip";
import {RouterProvider} from 'react-router-dom';
import {router} from './routes';
import {QueryClientProvider} from "@tanstack/react-query";
import {queryClient} from "@/lib/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";

import {AuthProvider} from './contexts/AuthContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <RouterProvider router={router}/>
            </AuthProvider>
            <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    </TooltipProvider>
  </StrictMode>,
)
