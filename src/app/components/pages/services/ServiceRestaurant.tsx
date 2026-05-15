import { useState } from "react";
import { Clock, Download, Users, ChefHat } from "lucide-react";

const dishes = [
  {
    image: "https://images.unsplash.com/photo-1513772457252-c0417654a2a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzc4MjkxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Изысканный ужин",
  },
  {
    image: "https://images.unsplash.com/photo-1750943041213-db8328856b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzc4MjkxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Авторская кухня",
  },
  {
    image: "https://images.unsplash.com/photo-1723437515844-fd3cb91ef1df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzc4MjkxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Деликатесы",
  },
];

export default function ServiceRestaurant() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1776763255189-3c8237aec808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzc4MjkxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl mb-4">Ресторан LUXURY</h1>
            <p className="text-xl">Изысканная кухня от шеф-повара</p>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Кулинарное мастерство</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            Наш ресторан предлагает уникальное гастрономическое путешествие, сочетая классические европейские
            традиции с современными кулинарными техниками. Шеф-повар создает авторские блюда из свежайших
            сезонных продуктов, а наш сомелье подберет идеальное вино из коллекции более 300 наименований.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <ChefHat className="w-12 h-12 text-accent mb-3" />
              <h4 className="mb-2">Шеф-повар</h4>
              <p className="text-sm text-muted-foreground">Обладатель звезды Мишлен</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="w-12 h-12 text-accent mb-3" />
              <h4 className="mb-2">Часы работы</h4>
              <p className="text-sm text-muted-foreground">
                Завтрак: 7:00-11:00<br />
                Обед: 12:00-15:00<br />
                Ужин: 18:00-23:00
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="w-12 h-12 text-accent mb-3" />
              <h4 className="mb-2">Вместимость</h4>
              <p className="text-sm text-muted-foreground">До 80 гостей</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dishes Gallery */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Наши блюда</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dishes.map((dish, idx) => (
              <div key={idx} className="group">
                <div className="aspect-square overflow-hidden border border-border mb-4">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl text-center">{dish.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Download */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Меню</h2>
          <p className="text-muted-foreground mb-8">
            Ознакомьтесь с нашим полным меню, включая завтраки, обеды, ужины и винную карту
          </p>
          <button
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
            style={{ borderRadius: '2px' }}
          >
            <Download className="w-5 h-5" />
            Скачать меню (PDF)
          </button>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Бронирование столика</h2>
          <div className="bg-background border border-border p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2">Имя</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm mb-2">Дата</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Время</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  >
                    <option value="">Выберите время</option>
                    <option>12:00</option>
                    <option>13:00</option>
                    <option>14:00</option>
                    <option>18:00</option>
                    <option>19:00</option>
                    <option>20:00</option>
                    <option>21:00</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-2">Гости</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  >
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6+</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                style={{ borderRadius: '2px' }}
              >
                Забронировать столик
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
