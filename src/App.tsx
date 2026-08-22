import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

const HomePage = lazy(() =>
  import('@/pages/Home').then((module) => ({ default: module.HomePage })),
)
const PropertiesPage = lazy(() =>
  import('@/pages/Properties').then((module) => ({ default: module.PropertiesPage })),
)
const PropertyDetailPage = lazy(() =>
  import('@/pages/PropertyDetail').then((module) => ({ default: module.PropertyDetailPage })),
)
const AboutPage = lazy(() =>
  import('@/pages/About').then((module) => ({ default: module.AboutPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/Contact').then((module) => ({ default: module.ContactPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound').then((module) => ({ default: module.NotFoundPage })),
)

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/propiedades" element={<PropertiesPage />} />
          <Route path="/propiedades/:slug" element={<PropertyDetailPage />} />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
