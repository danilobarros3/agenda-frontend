import { Routes, Route } from "react-router";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PrivateRoute } from "./private-route";
import Agenda from "@/pages/agenda";
import Commitment from "@/pages/commitment";
import { Login } from "@/pages/login";
import { RegisterAccount } from "@/pages/register-account";

export function Router() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/criar-conta" element={<RegisterAccount />} />
        <Route element={<PrivateRoute />}>
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/compromisso" element={<Commitment />} />
        </Route>
      </Routes>
      <Footer />
    </>
  );
}
