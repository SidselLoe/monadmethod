import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import useScrollToHash from "@/hooks/useScrollToHash";
import useGlobalScrollReveal from "@/hooks/useGlobalScrollReveal";
import Index from "./pages/Index.tsx";
import TheMethod from "./pages/TheMethod.tsx";
import Activations from "./pages/Activations";
import MonadLTS from "./pages/MonadLTS.tsx";
import MonadLTSApply from "./pages/MonadLTSApply.tsx";
import MonadLTSPreview from "./pages/MonadLTSPreview";
import About from "./pages/About.tsx";
import Apply from "./pages/Apply.tsx";
import ApplyBooked from "./pages/ApplyBooked.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsOfService from "./pages/TermsOfService.tsx";
import MeaningCeiling from "./pages/blog/MeaningCeiling.tsx";
import PushVsPull from "./pages/blog/PushVsPull.tsx";
import InternalOperatingSystem from "./pages/blog/InternalOperatingSystem.tsx";
import LettingGo from "./pages/blog/LettingGo.tsx";
import StayingThisWay from "./pages/blog/StayingThisWay.tsx";
import ShadowWork from "./pages/blog/ShadowWork.tsx";
import Blog from "./pages/Blog.tsx";
import NotFound from "./pages/NotFound.tsx";
import Welcome from "./pages/Welcome.tsx";
import Upgrade2027 from "./pages/Upgrade2027";
import Upgrade2027ThankYou from "./pages/Upgrade2027ThankYou";
import AttachmentMap from "./pages/AttachmentMap.tsx";

const queryClient = new QueryClient();

const ScrollHandler = () => {
  useScrollToHash();
  useGlobalScrollReveal();
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollHandler />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/the-method" element={<TheMethod />} />
          <Route path="/monad-os" element={<Navigate to="/" replace />} />
          <Route path="/activations" element={<Activations />} />
          <Route path="/monad-lts" element={<MonadLTS />} />
          <Route path="/monad-lts/apply" element={<MonadLTSApply />} />
          <Route path="/monad-lts/preview" element={<MonadLTSPreview />} />
          <Route path="/about" element={<About />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/apply/booked" element={<ApplyBooked />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/the-meaning-ceiling" element={<MeaningCeiling />} />
          <Route path="/blog/push-vs-pull" element={<PushVsPull />} />
          <Route path="/blog/internal-operating-system" element={<InternalOperatingSystem />} />
          <Route path="/blog/letting-go" element={<LettingGo />} />
          <Route path="/blog/what-are-you-getting-from-staying-this-way" element={<StayingThisWay />} />
          <Route path="/blog/how-to-start-shadow-work" element={<ShadowWork />} />
          <Route path="/attachment-map" element={<AttachmentMap />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/2027" element={<Upgrade2027 />} />
          <Route path="/2027/thank-you" element={<Upgrade2027ThankYou />} />
          <Route path="/welcome/:name" element={<Welcome />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
