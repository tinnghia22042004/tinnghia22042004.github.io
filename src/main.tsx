import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './app/App'
import './styles.css'

// Restore the path redirected by public/404.html on GitHub Pages.
const params = new URLSearchParams(location.search)
const redirected = params.get('p')
if (redirected) {
  const restored = redirected.replace(/~and~/g, '&')
  history.replaceState(null, '', restored)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
