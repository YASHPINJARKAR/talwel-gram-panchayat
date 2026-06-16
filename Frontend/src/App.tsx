import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";

import Index from "./pages/Index";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Router>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;





// public
// src
// test-results
// bun.lock
// components.json
// eslint.config.js
// gitignore.txt
// index.html
// log-utf8.txt
// log.txt
// package-lock.json
// package.json
// playwright-fixture.ts
// playwright.config.ts
// playwright.log
// playwright2.txt
// postcss.config.js
// README.md
// tailwind.config.ts
// test-console.spec.ts
// tsconfig.app.json
// tsconfig.json
// tsconfig.node.json
// vite.config.ts
// vitest.config.ts
// dist\assets
// dist\favicon.ico
// dist\index.html
// dist\placeholder.svg
// dist\robots.txt
// dist\assets\gallery-farms-nhhGPzlP.jpg
// dist\assets\gallery-festival-Cx1ytDec.jpg
// dist\assets\gallery-panchayat-DiozNGVT.jpg
// dist\assets\gallery-road-BlpCQog8.jpg
// dist\assets\gallery-school-CRUtRhpQ.jpg
// dist\assets\gallery-watertank-CNQuNlqN.jpg
// dist\assets\hero-village-B2YzjQEh.jpg
// dist\assets\index-C5LGy41z.css
// dist\assets\index-Cgq1DSZw.js
// dist\assets\logo-8SFZar0C.png
// dist\assets\village-landscape-HphQBsZ0.jpg
// dist\assets\village-map-DDZhVy0v.jpg
// public\favicon.ico
// public\placeholder.svg
// public\robots.txt
// src\assets
// src\components
// src\contexts
// src\hooks
// src\lib
// src\pages
// src\test
// src\translations
// src\App.css
// src\App.tsx
// src\index.css
// src\main.tsx
// src\vite-env.d.ts
// src\assets\gallery-farms.jpg
// src\assets\gallery-festival.jpg
// src\assets\gallery-panchayat.jpg
// src\assets\gallery-road.jpg
// src\assets\gallery-school.jpg
// src\assets\gallery-watertank.jpg
// src\assets\hero-village.jpg
// src\assets\logo.png
// src\assets\village-landscape.jpg
// src\assets\village-map.jpg
// src\components\ui
// src\components\AboutSection.tsx
// src\components\AgricultureSection.tsx
// src\components\ChatbotUI.tsx
// src\components\CleanVillageSection.tsx
// src\components\ComplaintSection.tsx
// src\components\DashboardSection.tsx
// src\components\EmergencySection.tsx
// src\components\Footer.tsx
// src\components\GallerySection.tsx
// src\components\GovernanceSection.tsx
// src\components\Header.tsx
// src\components\HeroSection.tsx
// src\components\MapSection.tsx
// src\components\MembersSection.tsx
// src\components\NavLink.tsx
// src\components\NewsSection.tsx
// src\components\SchemesSection.tsx
// src\components\ServicesSection.tsx
// src\components\SmartVillageSection.tsx
// src\components\TaxSection.tsx
// src\components\ui\accordion.tsx
// src\components\ui\alert-dialog.tsx
// src\components\ui\alert.tsx
// src\components\ui\aspect-ratio.tsx
// src\components\ui\avatar.tsx
// src\components\ui\badge.tsx
// src\components\ui\breadcrumb.tsx
// src\components\ui\button.tsx
// src\components\ui\calendar.tsx
// src\components\ui\card.tsx
// src\components\ui\carousel.tsx
// src\components\ui\chart.tsx
// src\components\ui\checkbox.tsx
// src\components\ui\collapsible.tsx
// src\components\ui\command.tsx
// src\components\ui\context-menu.tsx
// src\components\ui\dialog.tsx
// src\components\ui\drawer.tsx
// src\components\ui\dropdown-menu.tsx
// src\components\ui\form.tsx
// src\components\ui\hover-card.tsx
// src\components\ui\input-otp.tsx
// src\components\ui\input.tsx
// src\components\ui\label.tsx
// src\components\ui\menubar.tsx
// src\components\ui\navigation-menu.tsx
// src\components\ui\pagination.tsx
// src\components\ui\popover.tsx
// src\components\ui\progress.tsx
// src\components\ui\radio-group.tsx
// src\components\ui\resizable.tsx
// src\components\ui\scroll-area.tsx
// src\components\ui\select.tsx
// src\components\ui\separator.tsx
// src\components\ui\sheet.tsx
// src\components\ui\sidebar.tsx
// src\components\ui\skeleton.tsx
// src\components\ui\slider.tsx
// src\components\ui\sonner.tsx
// src\components\ui\switch.tsx
// src\components\ui\table.tsx
// src\components\ui\tabs.tsx
// src\components\ui\textarea.tsx
// src\components\ui\toast.tsx
// src\components\ui\toaster.tsx
// src\components\ui\toggle-group.tsx
// src\components\ui\toggle.tsx
// src\components\ui\tooltip.tsx
// src\components\ui\use-toast.ts
// src\contexts\LanguageContext.tsx
// src\hooks\use-mobile.tsx
// src\hooks\use-toast.ts
// src\lib\utils.ts
// src\pages\Index.tsx
// src\pages\NotFound.tsx
// src\test\example.test.ts
// src\test\setup.ts
// src\translations\en.ts
// src\translations\hi.ts
// src\translations\index.ts
// src\translations\mr.ts
// test-results\.last-run.json