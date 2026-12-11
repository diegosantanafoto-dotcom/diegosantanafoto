import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from './context/LanguageContext'
import { ConsentProvider } from './context/ConsentContext'
import { registerStudioWebMcpTools } from './utils/webmcp'

registerStudioWebMcpTools()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ConsentProvider>
        <App />
      </ConsentProvider>
    </LanguageProvider>
  </StrictMode>,
)
