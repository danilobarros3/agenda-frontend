import { Router } from "./router/routes";
import { Toaster } from "sonner";
export default function App() {
  return (  
    <div className="min-h-screen flex flex-col">
      <Router />
      <Toaster 
        position="bottom-right" 
        richColors={true}
      />
    </div>
  );
}
