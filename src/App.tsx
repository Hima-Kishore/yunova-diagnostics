
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router'

import Home from './pages/Home'
import Services from './pages/Services'
import Ultrasound from './pages/services/Ultrasound'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/services',
      element: <Services />,
    },
    {
      path: '/services/ultrasound',
      element: <Ultrasound />,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
)

function App() {
  return <RouterProvider router={router} />
}

export default App
