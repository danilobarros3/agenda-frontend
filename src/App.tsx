import { BrowserRouter } from "react-router";
import { Router } from "./router/routes";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/auth-context";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen flex flex-col">
          <Router />
          <Toaster 
            position="bottom-right" 
            richColors={true}
          />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
