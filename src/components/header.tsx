import { useAuth } from "@/context/auth-context";
import { CalendarIcon, User, LogOut } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { isAuthenticated, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };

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
        {isAuthenticated && (
          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center justify-center p-2 rounded-full hover:bg-white transition-colors cursor-pointer"
                aria-label="Menu do usuário"
              >
                <User className="size-6 text-white hover:text-black" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 bg-black border-gray-700">
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 text-sm text-white hover:bg-zinc-900 focus:bg-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <LogOut className="size-4 text-white hover:text-black" />
                <span className="text-white">Sair</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}

