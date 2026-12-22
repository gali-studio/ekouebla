import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import EcranHome from "./pages/EcranHome";
import Work from "./pages/Work";
import WorkProduct from "./pages/WorkProduct";
import ProjectIndex from "./pages/ProjectIndex";
import About from "./pages/About";
import Services from "./pages/Services";
import Project from "./pages/Project";
import Collections from "./pages/Collections";
import Expositions from "./pages/Expositions";
import Contact from "./pages/Contact";
import CheckoutReturn from "./pages/CheckoutReturn";
import NotFound from "./pages/NotFound";
import CookieBanner from "./components/CookieBanner";
import CursorDot from "./components/CursorDot";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import PageTitle from "./components/PageTitle";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CursorDot />
      <ScrollProgress />
      <BackToTop />
      <BrowserRouter>
        <PageTitle />
        <Routes>
          <Route path="/" element={<EcranHome />} />
          <Route path="/portfolio" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkProduct />} />
          <Route path="/gallery" element={<ProjectIndex />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/expositions" element={<Expositions />} />
          <Route path="/project/:id" element={<Project />} />
          <Route path="/checkout/return" element={<CheckoutReturn />} />
          <Route path="/persona" element={<Navigate to="/about" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
