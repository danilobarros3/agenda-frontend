export function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black text-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-center">
          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} Agenda. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
