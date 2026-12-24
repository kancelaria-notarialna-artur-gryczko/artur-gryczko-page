import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout.tsx'
import { paths } from './content/pages.ts'
import { ContactPage } from './pages/ContactPage.tsx'
import { DocumentsPage } from './pages/DocumentsPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NewsPage } from './pages/NewsPage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'
import { PrivacyPage } from './pages/PrivacyPage.tsx'
import { ServicesPage } from './pages/ServicesPage.tsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.contact, element: <ContactPage /> },
      { path: paths.services, element: <ServicesPage /> },
      { path: paths.documents, element: <DocumentsPage /> },
      { path: paths.news, element: <NewsPage /> },
      { path: paths.privacy, element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
