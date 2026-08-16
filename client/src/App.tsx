/*
  Aurum Estates — Midnight Editorial / Mumbai After Dark
  The shell intentionally defaults to dark so shared primitives and notifications
  never flash a light theme against the cinematic page.
*/
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { LoadingScreen } from "./components/LoadingScreen";
import { ScrollToTop } from "./components/ScrollToTop";
import { Navbar } from "./components/Navbar";
import Builders from "./pages/Builders";
import BuilderDetail from "./pages/BuilderDetail";
import Cities from "./pages/Cities";
import Portfolio from "./pages/Portfolio";
import ProjectDetail from "./pages/ProjectDetail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/builders" component={Builders} />
      <Route path="/builders/:id" component={BuilderDetail} />
      <Route path="/builders/:id/projects/:projectId" component={ProjectDetail} />
      <Route path="/cities" component={Cities} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <ScrollToTop />
          <LoadingScreen />
          <Navbar />
          <Toaster theme="dark" />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
