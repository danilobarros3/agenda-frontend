import Agenda from "@/pages/agenda";
import Commitment from "@/pages/commitment";
import { BrowserRouter, Routes, Route } from "react-router";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";


export function Router() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 overflow-y-auto pt-16 pb-16">
          <Routes>
            <Route path="/" element={<Agenda />} />
            <Route path="/compromisso" element={<Commitment />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
