import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProjectIndex from "./pages/ProjectIndex";
import About from "./pages/About";
import Project from "./pages/Project";
import Collections from "./pages/Collections";
import Expositions from "./pages/Expositions";
import Contact from "./pages/Contact";
import CheckoutReturn from "./pages/CheckoutReturn";
import NotFound from "./pages/NotFound";
import ContentProtection from "./components/ContentProtection";
import CookieBanner from "./components/CookieBanner";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ContentProtection />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProjectIndex />} />
          <Route path="/persona" element={<About />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/expositions" element={<Expositions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/project/:id" element={<Project />} />
          <Route path="/checkout/return" element={<CheckoutReturn />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
