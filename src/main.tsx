import { RouterProvider, createRouter } from '@tanstack/react-router'
import { Amplify } from 'aws-amplify'
import React from 'react'
import ReactDOM from 'react-dom/client'
import outputs from '../amplify_outputs.json'
import './globals.css'
import { routeTree } from './routeTree.gen'

Amplify.configure(outputs)

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
