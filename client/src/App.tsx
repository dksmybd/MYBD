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
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminLogin from "@/pages/admin/Login";

function Router() {
  return (
    <Switch>
      <Route path="/admin/login" component={AdminLogin}/>
      <Route path="/admin/*" component={AdminDashboard}/>
      <Route path="/">
        <Layout><Home/></Layout>
      </Route>
      <Route path="/about">
        <Layout><AboutUs/></Layout>
      </Route>
      <Route path="/products">
        <Layout><Products/></Layout>
      </Route>
      <Route path="/corporate-gifts">
        <Layout><CorporateGifts/></Layout>
      </Route>
      <Route path="/faqs">
        <Layout><FAQs/></Layout>
      </Route>
      <Route path="/blog">
        <Layout><Blog/></Layout>
      </Route>
      <Route path="/contact">
        <Layout><ContactUs/></Layout>
      </Route>
      <Route>
        <Layout><NotFound/></Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;