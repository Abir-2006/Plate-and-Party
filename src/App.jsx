import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingCartPill from './components/FloatingCartPill';
import CartSummary from './components/CartSummary';

import HomePage from './pages/HomePage';
import BookChefPage from './pages/BookChefPage';
import PlanEventPage from './pages/PlanEventPage';
import WhyUsPage from './pages/WhyUsPage';
import CheckoutPage from './pages/CheckoutPage';
import PresentationPage from './pages/PresentationPage';

export default function App() {
  return (
    <ErrorBoundary>
      <BookingProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
            <Navbar />
            
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/book-chef" element={<BookChefPage />} />
                <Route path="/plan-event" element={<PlanEventPage />} />
                <Route path="/why-us" element={<WhyUsPage />} />
                <Route path="/presentation" element={<PresentationPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                {/* Fallback route */}
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>

            <Footer />

            {/* Persistent global cart drawer and quick-access pill */}
            <CartSummary />
            <FloatingCartPill />
          </div>
        </BrowserRouter>
      </BookingProvider>
    </ErrorBoundary>
  );
}
