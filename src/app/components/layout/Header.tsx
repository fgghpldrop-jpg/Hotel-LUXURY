import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { useAuth } from "../contexts/AuthContext";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileRoomsOpen, setMobileRoomsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  
  const { theme, toggleTheme, mounted } = useTheme(); // хук тёмной темы
  const { isAuthenticated, user } = useAuth(); // хук авторизации

  const navLinkClass =
    "text-foreground hover:text-accent transition-all duration-300 ease-out text-sm font-bold uppercase tracking-widest whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-full";

  const dropdownLinkClass =
    "block px-6 py-3 hover:bg-accent/10 hover:pl-8 transition-all duration-300 ease-out text-sm font-medium whitespace-nowrap transform hover:translate-x-1";

  return (
    <header className="sticky top-0 z-[100] bg-background border-b border-border shadow-sm">
      {/* Десктопная версия */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            
            {/* Левая часть: LUXURY | Навигация */}
            <div className="flex items-center gap-6">
              <Link to="/" className="inline-block group shrink-0">
                <h1 className="text-3xl tracking-[0.5em] text-foreground group-hover:text-accent transition-colors font-light translate-x-[0.25em]">
                  LUXURY
                </h1>
              </Link>

              <div className="h-6 w-px bg-border shrink-0" />

              <nav className="flex items-center gap-6" aria-label="Основная навигация">
                <Link to="/about" className={navLinkClass}>
                  Об отеле
                </Link>

                <div className="relative group">
                  <button
                    className={`${navLinkClass} flex items-center gap-1 py-2`}
                    aria-haspopup="true"
                  >
                    Номера{" "}
                    <ChevronDown className="w-4 h-4 transition-transform duration-300 ease-out group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 pt-4 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform origin-top -translate-y-2 group-hover:translate-y-0">
                    <div className="bg-card border border-border shadow-xl min-w-[200px] py-2 rounded-sm overflow-hidden">
                      <Link to="/rooms/standard" className={dropdownLinkClass}>
                        Стандарт
                      </Link>
                      <Link to="/rooms/luxury" className={dropdownLinkClass}>
                        Люкс
                      </Link>
                      <Link to="/rooms/family" className={dropdownLinkClass}>
                        Семейный
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <button
                    className={`${navLinkClass} flex items-center gap-1 py-2`}
                    aria-haspopup="true"
                  >
                    Услуги{" "}
                    <ChevronDown className="w-4 h-4 transition-transform duration-300 ease-out group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 pt-4 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform origin-top -translate-y-2 group-hover:translate-y-0">
                    <div className="bg-card border border-border shadow-xl min-w-[220px] py-2 rounded-sm overflow-hidden">
                      <Link to="/services/restaurant" className={dropdownLinkClass}>
                        Ресторан
                      </Link>
                      <Link to="/services/spa" className={dropdownLinkClass}>
                        Спа
                      </Link>
                      <Link to="/services/conference" className={dropdownLinkClass}>
                        Конференц-залы
                      </Link>
                    </div>
                  </div>
                </div>

                <Link to="/gallery" className={navLinkClass}>
                  Галерея
                </Link>
                
                <Link to="/promotions" className={navLinkClass}>
                  Акции
                </Link>
              </nav>
            </div>

            {/* Правая часть: Переключатель темы + Войти + Забронировать */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Переключатель тёмной темы */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="p-2 text-foreground hover:text-accent transition-colors rounded-full hover:bg-accent/10"
                  aria-label={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
                >
                  {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              )}

              {/* Кнопки Войти/Личный кабинет + Забронировать */}
              <div className="flex items-center">
                {isAuthenticated ? (
                  <Link
                    to="/profile"
                    className="px-4 py-1.5 bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 ease-out text-[11px] font-bold tracking-widest rounded-l"
                  >
                    {user?.firstName?.toUpperCase() || "ПРОФИЛЬ"}
                  </Link>
                ) : (
                  <Link
                    to="/auth"
                    className="px-6 py-1.5 bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 ease-out text-[11px] font-bold tracking-widest rounded-l"
                  >
                    ВОЙТИ
                  </Link>
                )}
                <Link
                  to="/booking"
                  className="px-5 py-2 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 hover:shadow-lg transition-all duration-300 ease-out text-[11px] font-bold tracking-widest shadow-md rounded-r -ml-[2px]"
                >
                  ЗАБРОНИРОВАТЬ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Мобильная версия */}
      <div className="lg:hidden flex items-center justify-between px-4 py-4">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-foreground p-1"
          aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <Link to="/" className="text-2xl tracking-widest text-foreground font-light">
          LUXURY
        </Link>
        {mounted && (
          <button
            onClick={toggleTheme}
            className="text-foreground p-1"
            aria-label={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        )}
      </div>

      {/* Мобильное меню */}
      <div className={`fixed inset-0 top-[60px] bg-background z-50 p-6 flex flex-col gap-2 overflow-y-auto transition-all duration-300 ease-out transform ${mobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'}`}>
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xl font-medium border-b border-border pb-3 hover:text-accent hover:pl-4 transition-all duration-300 ease-out"
          >
            Главная
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xl font-medium border-b border-border pb-3 hover:text-accent hover:pl-4 transition-all duration-300 ease-out"
          >
            Об отеле
          </Link>

          <div>
            <button
              onClick={() => setMobileRoomsOpen(!mobileRoomsOpen)}
              className="flex items-center justify-between w-full text-xl font-medium border-b border-border pb-3"
            >
              <span>Номера</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${mobileRoomsOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileRoomsOpen && (
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <Link
                  to="/rooms/standard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg py-1"
                >
                  Стандарт
                </Link>
                <Link
                  to="/rooms/luxury"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg py-1"
                >
                  Люкс
                </Link>
                <Link
                  to="/rooms/family"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg py-1"
                >
                  Семейный
                </Link>
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="flex items-center justify-between w-full text-xl font-medium border-b border-border pb-3"
            >
              <span>Услуги</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <Link
                  to="/services/restaurant"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg py-1"
                >
                  Ресторан
                </Link>
                <Link
                  to="/services/spa"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg py-1"
                >
                  Спа
                </Link>
                <Link
                  to="/services/conference"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg py-1"
                >
                  Конференц-залы
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xl font-medium border-b border-border pb-3 hover:text-accent hover:pl-4 transition-all duration-300 ease-out"
          >
            Галерея
          </Link>
          <Link
            to="/promotions"
            onClick={() => setMobileMenuOpen(false)}
            className="text-xl font-medium border-b border-border pb-3 hover:text-accent hover:pl-4 transition-all duration-300 ease-out"
          >
            Акции
          </Link>
          {isAuthenticated ? (
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-medium border-b border-border pb-3 hover:text-accent hover:pl-4 transition-all duration-300 ease-out"
            >
              {user?.firstName || "Личный кабинет"}
            </Link>
          ) : (
            <Link
              to="/auth"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-medium border-b border-border pb-3 hover:text-accent hover:pl-4 transition-all duration-300 ease-out"
            >
              Войти
            </Link>
          )}
          <Link
            to="/booking"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 py-4 bg-primary text-primary-foreground text-center font-bold text-lg tracking-widest rounded-[2px] hover:scale-105 hover:shadow-lg transition-all duration-300 ease-out"
          >
            ЗАБРОНИРОВАТЬ
          </Link>
        </div>
    </header>
  );
}