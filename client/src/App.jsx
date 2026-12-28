import { QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { Route, Switch } from "wouter";
import { Toaster } from "./components/ui/toaster.jsx";
import { queryClient } from "./lib/queryClient.js";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/not-found.jsx";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <Switch>
          <Route path="/" component={Home} />
          <Route component={NotFound} />
        </Switch>
      </MotionConfig>

      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
