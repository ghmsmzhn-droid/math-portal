/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — كل الصفحات تستخدم غلافًا موحدًا
 * ليبقى الانتقال بين الصف والخدمات والروابط مفهومًا ومتسقًا.
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteShell } from "@/components/SiteShell";
import NotFound from "@/pages/NotFound";
import AboutPage from "@/pages/AboutPage";
import AlirtibatGamePage from "@/pages/AlirtibatGamePage";
import ContactPage from "@/pages/ContactPage";
import DomainRangeGame from "@/pages/DomainRangeGame";
import ExcellencePage from "@/pages/ExcellencePage";
import GradePage from "@/pages/GradePage";
import Home from "@/pages/Home";
import LessonPage from "@/pages/LessonPage";
import ServicePage from "@/pages/ServicePage";
import { Route, Router as WouterRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";


function Router() {
  const basePath = import.meta.env.BASE_URL === "/" ? "" : import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <WouterRouter base={basePath}>
      <Switch>
        <Route path="/game/domain-range" component={DomainRangeGame} />
        <Route>
          <SiteShell>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/about" component={AboutPage} />
              <Route path="/contact" component={ContactPage} />
              <Route path="/excellence" component={ExcellencePage} />
              <Route path="/grade/1/games/alirtibat" component={AlirtibatGamePage} />
              <Route path="/grade/:id/lessons/:slug" component={({ params }) => <LessonPage gradeId={params.id} slug={params.slug} />} />
              <Route path="/grade/:id/:service" component={({ params }) => <ServicePage gradeId={params.id} serviceKey={params.service} />} />
              <Route path="/grade/:id" component={({ params }) => <GradePage gradeId={params.id} />} />
              <Route path="/404" component={NotFound} />
              <Route component={NotFound} />
            </Switch>
          </SiteShell>
        </Route>
      </Switch>
    </WouterRouter>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
