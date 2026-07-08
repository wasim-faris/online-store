// import { useEffect } from 'react';
// import { BrowserRouter, useLocation } from 'react-router-dom';
// import { CartProvider } from './contexts/CartContext';
// import { ToastProvider } from './contexts/ToastContext';
// import Navbar from './components/layout/Navbar';
// import Footer from './components/layout/Footer';
// import CartSidebar from './components/layout/CartSidebar';
// import AppRoutes from './routes/AppRoutes';

// function ScrollToTop() {
//   const { pathname } = useLocation();
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);
//   return null;
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <CartProvider>
//         <ToastProvider>
//           <div className="flex flex-col min-h-screen pt-16 md:pt-20">
//             <ScrollToTop />
//             <Navbar />
//             <main className="flex-1 flex flex-col">
//               <AppRoutes />
//             </main>
//             <Footer />
//             <CartSidebar />
//           </div>
//         </ToastProvider>
//       </CartProvider>
//     </BrowserRouter>
//   );
// }
import { useEffect } from "react";
import { supabase } from "./lib/supabase";

function App() {
  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase
        .from("test")
        .select("*");

      console.log("Data:", data);
      console.log("Error:", error);
    }

    testConnection();
  }, []);

  return (
    <div>
      <h1>Testing Supabase...</h1>
    </div>
  );
}

export default App;