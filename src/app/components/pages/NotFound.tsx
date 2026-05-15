import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl mb-4 text-accent">404</h1>
        <h2 className="text-4xl mb-6">Страница не найдена</h2>
        <p className="text-lg text-muted-foreground mb-8">
          К сожалению, запрашиваемая страница не существует
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
          style={{ borderRadius: '2px' }}
        >
          <Home className="w-5 h-5" />
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
