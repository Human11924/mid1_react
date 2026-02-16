import logo from './logo.svg';
import './App.css';
import { Navigate, Routes, Route } from 'react-router-dom';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Navigate to='/products' replace/> }/>
      <Route path='/products' element={<ProductsPage />} />
      <Route path='/products/:id' element={<ProductDetailsPage />} />
    </Routes>
  );
}

export default App;
