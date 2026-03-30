import type { AppProps } from 'next/app'
import { CartProvider } from '@/src/context/CartContext'
import Navbar from '@/src/components/Navbar/Navbar'
import Footer from '@/src/components/Footer/Footer'   // add if you have one
import '@/src/app/globals.css' 
import '@/src/app/products/Products.css'  // add if you have specific styles for products page

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
    </CartProvider>
  )
}