import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import RoutesPrincipal from './routes/RoutesPrincipal'
import { BrowserRouter } from 'react-router-dom'

function App() {
  
  return <BrowserRouter>
    <RoutesPrincipal/>
  </BrowserRouter>
  
}

export default App
