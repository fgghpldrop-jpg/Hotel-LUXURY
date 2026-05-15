import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="mb-4">LUXURY</h3>
            <p className="text-sm text-muted-foreground">
              Элегантность и изысканность в каждой детали. Ваш дом вдали от дома.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Навигация</h4>
            <nav className="space-y-2 text-sm">
              <Link to="/" className="block hover:text-accent transition-colors">
                Главная
              </Link>
              <Link to="/about" className="block hover:text-accent transition-colors">
                Об отеле
              </Link>
              <Link to="/gallery" className="block hover:text-accent transition-colors">
                Галерея
              </Link>
              <Link to="/contacts" className="block hover:text-accent transition-colors">
                Контакты
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4">Услуги</h4>
            <nav className="space-y-2 text-sm">
              <Link to="/services/restaurant" className="block hover:text-accent transition-colors">
                Ресторан
              </Link>
              <Link to="/services/spa" className="block hover:text-accent transition-colors">
                Спа-центр
              </Link>
              <Link to="/services/conference" className="block hover:text-accent transition-colors">
                Конференц-залы
              </Link>
              <Link to="/test-lab" className="block hover:text-accent transition-colors">
                Test-Lab
              </Link>
            </nav>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="mb-4">Подписка</h4>
            <form className="mb-4">
              <input
                type="email"
                placeholder="Ваш email"
                className="w-full px-4 py-2 bg-input-background border border-border text-sm mb-2"
                style={{ borderRadius: '2px' }}
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-primary text-primary-foreground border border-primary text-sm hover:bg-primary/90 transition-colors"
                style={{ borderRadius: '2px' }}
              >
                Подписаться
              </button>
            </form>
            <div className="flex gap-4">
              <a href="#" className="text-accent hover:text-accent/80 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-accent hover:text-accent/80 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-accent hover:text-accent/80 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-accent hover:text-accent/80 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2026 LUXURY Hotel. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
