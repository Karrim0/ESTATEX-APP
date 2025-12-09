import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/common/LuxuryHeader';
import ErrorBoundary from './components/common/ErrorBoundary';
import { FullPageLoader } from './components/common/LoadingStates';
import './App.css';

// Lazy load pages
const Home = lazy(() => import('./pages/LuxuryRealEstateHome'));
const PropertyDetails = lazy(() => import('./pages/LuxuryPropertyDetails'));
const Saved = lazy(() => import('./pages/Saved'));

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        <Header />
        
        <Suspense fallback={<FullPageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/saved" element={<Saved />} />
            
            {/* 404 Page */}
            <Route path="*" element={
              <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="text-center px-4">
                  <div className="text-8xl mb-4">🏠</div>
                  <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                  <p className="text-xl text-gray-600 mb-8">Oops! Page not found</p>
                  <a 
                    href="/" 
                    className="inline-block px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold tracking-widest rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
                  >
                    GO HOME
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}

export default App;