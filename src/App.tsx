
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router'

import Home from './pages/Home'
import Services from './pages/Services'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/services',
    element: <Services />,
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
