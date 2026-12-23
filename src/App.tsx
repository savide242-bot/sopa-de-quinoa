import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ZucchiniBars from "./pages/ZucchiniBars";
import CarrotCheeseWaffles from "./pages/CarrotCheeseWaffles";
import SweetPotatoMiniPizzas from "./pages/SweetPotatoMiniPizzas";
import BakedCodFingers from "./pages/BakedCodFingers";
import CreamySalmonSoup from "./pages/CreamySalmonSoup";
import PumpkinRicottaPancakes from "./pages/PumpkinRicottaPancakes";
import SalmonSpinachQuinoaSoup from "./pages/SalmonSpinachQuinoaSoup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SalmonSpinachQuinoaSoup />} />
          <Route path="/salmon-spinach-quinoa-soup" element={<SalmonSpinachQuinoaSoup />} />
          <Route path="/salmon-spinach-quinoa-soup/*" element={<SalmonSpinachQuinoaSoup />} />
          <Route path="/meal-planner" element={<SalmonSpinachQuinoaSoup initialTab="planner" />} />
          <Route path="/meal-planner/*" element={<SalmonSpinachQuinoaSoup initialTab="planner" />} />
          <Route path="/weekly-meal-plan" element={<SalmonSpinachQuinoaSoup initialTab="planner" />} />
          <Route path="/weekly-meal-plan/*" element={<SalmonSpinachQuinoaSoup initialTab="planner" />} />
          <Route path="/pumpkin-ricotta-pancakes" element={<PumpkinRicottaPancakes />} />
          <Route path="/pumpkin-ricotta-pancakes/*" element={<PumpkinRicottaPancakes />} />
          <Route path="/pumpkin-pancakes" element={<PumpkinRicottaPancakes />} />
          <Route path="/pumpkin-pancakes/*" element={<PumpkinRicottaPancakes />} />
          <Route path="/pancakes" element={<PumpkinRicottaPancakes />} />
          <Route path="/pancakes/*" element={<PumpkinRicottaPancakes />} />
          <Route path="/creamy-salmon-soup" element={<CreamySalmonSoup />} />
          <Route path="/creamy-salmon-soup/*" element={<CreamySalmonSoup />} />
          <Route path="/salmon-soup" element={<CreamySalmonSoup />} />
          <Route path="/salmon-soup/*" element={<CreamySalmonSoup />} />
          <Route path="/creamy-salmon-sweet-potato-broccoli-soup" element={<CreamySalmonSoup />} />
          <Route path="/creamy-salmon-sweet-potato-broccoli-soup/*" element={<CreamySalmonSoup />} />
          <Route path="/baked-cod-fingers" element={<BakedCodFingers />} />
          <Route path="/baked-cod-fingers/*" element={<BakedCodFingers />} />
          <Route path="/cod-fingers" element={<BakedCodFingers />} />
          <Route path="/cod-fingers/*" element={<BakedCodFingers />} />
          <Route path="/mini-pizza" element={<SweetPotatoMiniPizzas />} />
          <Route path="/mini-pizza/*" element={<SweetPotatoMiniPizzas />} />
          <Route path="/mini-pizzas" element={<SweetPotatoMiniPizzas />} />
          <Route path="/mini-pizzas/*" element={<SweetPotatoMiniPizzas />} />
          <Route path="/sweet-potato-mini-pizzas" element={<SweetPotatoMiniPizzas />} />
          <Route path="/sweet-potato-mini-pizzas/*" element={<SweetPotatoMiniPizzas />} />
          <Route path="/carrot-cheese-waffles" element={<CarrotCheeseWaffles />} />
          <Route path="/savory-carrot-cheese-waffles" element={<CarrotCheeseWaffles />} />
          <Route path="/waffles" element={<CarrotCheeseWaffles />} />
          <Route path="/zucchini-bars" element={<ZucchiniBars />} />
          <Route path="/baked-zucchini-bars" element={<ZucchiniBars />} />
          <Route path="/baked-zucchini-egg-cheese-bars" element={<ZucchiniBars />} />
          <Route path="/broccoli-tots" element={<Index />} />
          {/* Default fallback: always render the main recipe page */}
          <Route path="*" element={<SalmonSpinachQuinoaSoup />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
