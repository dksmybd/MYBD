import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AboutUs from "@/pages/AboutUs";
import Products from "@/pages/Products";
import CorporateGifts from "@/pages/CorporateGifts";
import FAQs from "@/pages/FAQs";
import Blog from "@/pages/Blog";
import ContactUs from "@/pages/ContactUs";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/about" component={AboutUs}/>
      <Route path="/products" component={Products}/>
      <Route path="/corporate-gifts" component={CorporateGifts}/>
      <Route path="/faqs" component={FAQs}/>
      <Route path="/blog" component={Blog}/>
      <Route path="/contact" component={ContactUs}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Layout>
          <Toaster />
          <Router />
        </Layout>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;