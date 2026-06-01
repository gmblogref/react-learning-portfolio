import { Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './layouts/MainLayout'
import ApiPracticePage from './pages/ApiPracticePage'
import CollectionsPage from './pages/CollectionsPage'
import ComponentPracticePage from './pages/ComponentPracticePage'
import FormsPage from './pages/FormsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="components" element={<ComponentPracticePage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="forms" element={<FormsPage />} />
          <Route path="api" element={<ApiPracticePage />} />
          <Route path='*' element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
