import Catalog from "@/components/Catalog";
import CartDrawer from "@/components/CartDrawer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Snow from "@/components/Snow";
import { CustomOrders, Features, Footer, Story } from "@/components/Sections";
import { CartProvider } from "@/context/CartContext";

export default function HomePage() {
  return (
    <CartProvider>
      <Snow />
      <Header />
      <main>
        <Hero />
        <Catalog />
        <CustomOrders />
        <Features />
        <Story />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
