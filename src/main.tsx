import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// React manages the same head tags during client-side navigation.
document.head.querySelectorAll('[data-seo]').forEach(tag => tag.remove())

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
