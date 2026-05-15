import { useState } from "react";
import { Users, Wifi, Coffee, Projector, Monitor, Mic } from "lucide-react";

const halls = [
  {
    name: "Зал \"Империал\"",
    capacity: {
      theatre: 120,
      classroom: 80,
      banquet: 100,
      cocktail: 150,
    },
    area: "180 м²",
    features: ["Проектор 4K", "Конференц-система", "Естественное освещение", "Разделяется на 2 зала"],
  },
  {
    name: "Зал \"Бизнес\"",
    capacity: {
      theatre: 60,
      classroom: 40,
      banquet: 50,
      boardroom: 30,
    },
    area: "90 м²",
    features: ["LED экран", "Видеоконференц-связь", "Флипчарт", "Подиум"],
  },
  {
    name: "Переговорная \"Эксклюзив\"",
    capacity: {
      boardroom: 16,
    },
    area: "35 м²",
    features: ["Овальный стол", "Видеоконференц-связь", "Кофе-брейк зона", "Сенсорная панель управления"],
  },
];

const equipment = [
  { icon: Projector, label: "Проекторы и экраны" },
  { icon: Monitor, label: "LED дисплеи" },
  { icon: Mic, label: "Аудиосистема" },
  { icon: Wifi, label: "Высокоскоростной Wi-Fi" },
  { icon: Coffee, label: "Кофе-брейк сервис" },
  { icon: Users, label: "Техническая поддержка" },
];

export default function ServiceConference() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    date: "",
    attendees: "",
    hall: "",
    message: "",
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1776993298456-98c71c0e177e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnR8ZW58MXx8fHwxNzc4MjkxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Conference"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl mb-4">Конференц-залы</h1>
            <p className="text-xl">Идеальное пространство для вашего мероприятия</p>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Мероприятия любого формата</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Наши конференц-залы оснащены современным оборудованием и предлагают гибкие конфигурации для
            проведения деловых встреч, конференций, семинаров и банкетов. Профессиональная команда event-менеджеров
            обеспечит безупречную организацию вашего мероприятия.
          </p>
        </div>
      </section>

      {/* Equipment */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Оборудование и сервис</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipment.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-4 p-4 bg-background border border-border">
                  <Icon className="w-8 h-8 text-accent flex-shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Halls */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Наши залы</h2>
          <div className="space-y-8">
            {halls.map((hall, idx) => (
              <div key={idx} className="bg-muted border border-border p-8">
                <h3 className="text-3xl mb-6">{hall.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl mb-4">Вместимость</h4>
                    <div className="space-y-2 text-sm">
                      {Object.entries(hall.capacity).map(([layout, capacity]) => (
                        <div key={layout} className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground capitalize">
                            {layout === "theatre" && "Театр"}
                            {layout === "classroom" && "Класс"}
                            {layout === "banquet" && "Банкет"}
                            {layout === "cocktail" && "Коктейль"}
                            {layout === "boardroom" && "Переговорный стол"}
                          </span>
                          <span className="font-medium">{capacity} чел.</span>
                        </div>
                      ))}
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Площадь</span>
                        <span className="font-medium">{hall.area}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl mb-4">Особенности</h4>
                    <ul className="space-y-2">
                      {hall.features.map((feature, i) => (
                        <li key={i} className="text-sm text-muted-foreground">• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Form */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Запросить предложение</h2>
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
                  <label className="block text-sm mb-2">Компания</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                    placeholder="Название компании"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <div>
                  <label className="block text-sm mb-2">Телефон</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm mb-2">Дата мероприятия</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Кол-во участников</label>
                  <input
                    type="number"
                    value={formData.attendees}
                    onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                    placeholder="30"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Зал</label>
                  <select
                    value={formData.hall}
                    onChange={(e) => setFormData({ ...formData, hall: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  >
                    <option value="">Выберите зал</option>
                    <option>Империал</option>
                    <option>Бизнес</option>
                    <option>Эксклюзив</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Дополнительная информация</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-input-background border border-border"
                  style={{ borderRadius: '2px' }}
                  placeholder="Расскажите о вашем мероприятии, необходимом оборудовании, кейтеринге..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                style={{ borderRadius: '2px' }}
              >
                Отправить запрос
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
