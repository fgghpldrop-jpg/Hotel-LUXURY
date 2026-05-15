import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion"; // Импорт для анимаций

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      const success = login(formData.email, formData.password);
      if (success) {
        navigate("/profile");
      } else {
        setError("Неверный email или пароль");
      }
    } else {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
        setError("Заполните все обязательные поля");
        return;
      }
      const success = register(formData);
      if (success) {
        navigate("/profile");
      } else {
        setError("Пользователь с таким email уже существует");
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-background px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-background border border-border p-8 shadow-2xl"
      >
        <div className="flex mb-8 border-b border-border">
          <button
            onClick={() => { setIsLogin(true); setError(""); }}
            className={`flex-1 pb-4 text-xs uppercase tracking-[0.2em] transition-all relative ${
              isLogin ? "text-accent" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Вход
            {isLogin && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(""); }}
            className={`flex-1 pb-4 text-xs uppercase tracking-[0.2em] transition-all relative ${
              !isLogin ? "text-accent" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Регистрация
            {!isLogin && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
          </button>
        </div>

        <h2 className="text-2xl mb-6 text-center uppercase tracking-widest font-light">
          {isLogin ? "С возвращением" : "Создать аккаунт"}
        </h2>

        {/* Эффект Fade In/Out для ошибок */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 p-3 bg-destructive/10 border border-destructive/20 text-destructive text-xs text-center overflow-hidden"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Анимация появления дополнительных полей */}
          <AnimatePresence>
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-1 text-muted-foreground">Имя</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full p-3 bg-input-background border border-border focus:border-accent outline-none transition-all"
                      placeholder="Иван"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-1 text-muted-foreground">Фамилия</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full p-3 bg-input-background border border-border focus:border-accent outline-none transition-all"
                      placeholder="Иванов"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-1 text-muted-foreground">Телефон</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 bg-input-background border border-border focus:border-accent outline-none transition-all"
                    placeholder="+7 (999) 000-00-00"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-1 text-muted-foreground">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3 bg-input-background border border-border focus:border-accent outline-none transition-all"
              placeholder="example@mail.ru"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest mb-1 text-muted-foreground">Пароль</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full p-3 bg-input-background border border-border focus:border-accent outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            className="w-full py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors uppercase text-xs tracking-[0.2em] mt-4 font-bold"
            style={{ borderRadius: '2px' }}
          >
            {isLogin ? "Войти" : "Создать аккаунт"}
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs text-muted-foreground hover:text-accent transition-colors">
            Вернуться на главную
          </Link>
        </div>
      </motion.div>
    </div>
  );
}