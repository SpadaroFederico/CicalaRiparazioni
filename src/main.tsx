import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Font self-hosted (GDPR: nessuna richiesta a fonts.googleapis.com / gstatic.com).
// Solo i sottoinsiemi latin e latin-ext (coprono l'italiano), per non
// includere il sottoinsieme khmer inutile. Pesi usati dal sito:
// Lato 400/700 + corsivi, Konkhmer Sleokchher 400.
import '@fontsource/konkhmer-sleokchher/latin-400.css'
import '@fontsource/konkhmer-sleokchher/latin-ext-400.css'
import '@fontsource/lato/latin-400.css'
import '@fontsource/lato/latin-ext-400.css'
import '@fontsource/lato/latin-400-italic.css'
import '@fontsource/lato/latin-ext-400-italic.css'
import '@fontsource/lato/latin-700.css'
import '@fontsource/lato/latin-ext-700.css'
import '@fontsource/lato/latin-700-italic.css'
import '@fontsource/lato/latin-ext-700-italic.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
