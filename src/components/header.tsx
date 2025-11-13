import { CalendarIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black text-white shadow-md">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-xl font-semibold hover:opacity-80 transition-opacity"
        >
          <CalendarIcon className="size-5" />
          <span>Agenda</span>
        </Link>
      </div>
    </header>
  );
}

