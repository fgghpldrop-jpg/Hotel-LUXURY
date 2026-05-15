import { Waves, Droplets, Flame, Snowflake, Clock } from "lucide-react";

const treatments = [
  {
    icon: Droplets,
    title: "Массаж",
    items: ["Классический массаж 60 мин — 5000 ₽", "Тайский массаж 90 мин — 7500 ₽", "Стоун-терапия 75 мин — 6500 ₽"],
  },
  {
    icon: Flame,
    title: "Термальные процедуры",
    items: ["Финская сауна — 2000 ₽/час", "Турецкий хаммам — 2500 ₽/час", "Инфракрасная кабина — 1500 ₽/30 мин"],
  },
  {
    icon: Waves,
    title: "Водные процедуры",
    items: ["Гидромассаж — 3000 ₽/сеанс", "Контрастный душ — включено", "Ванна с эфирными маслами — 4000 ₽"],
  },
  {
    icon: Snowflake,
    title: "Уход за лицом и телом",
    items: ["Пилинг тела — 4500 ₽", "Обертывание — 5500 ₽", "Уход за лицом Premium — 6000 ₽"],
  },
];

const gallery = [
  {
    image: "https://images.unsplash.com/photo-1776763018829-ad685e621871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzcGElMjB3ZWxsbmVzcyUyMGx1eHVyeXxlbnwxfHx8fDE3NzgyODU2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Бассейн",
  },
  {
    image: "https://images.unsplash.com/photo-1769011496342-2bd1ad232d8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMGx1eHVyeXxlbnwxfHx8fDE3NzgyODU2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Сауна",
  },
  {
    image: "https://images.unsplash.com/photo-1761470575018-135c213340eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxzcGElMjB3ZWxsbmVzcyUyMGx1eHVyeXxlbnwxfHx8fDE3NzgyODU2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Термальная зона",
  },
];

export default function ServiceSpa() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1776763018829-ad685e621871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzcGElMjB3ZWxsbmVzcyUyMGx1eHVyeXxlbnwxfHx8fDE3NzgyODU2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Spa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl mb-4">Спа-центр LUXURY</h1>
            <p className="text-xl">Wellness & Релаксация</p>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Оазис спокойствия</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            Наш спа-центр площадью 800 м² — это пространство для полного расслабления и восстановления.
            Мы предлагаем широкий спектр процедур: от классических массажей до инновационных методик
            омоложения. Термальная зона включает финскую сауну, турецкий хаммам, бассейн с подогревом
            и зоны релаксации.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Наши зоны</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {gallery.map((item, idx) => (
              <div key={idx} className="group">
                <div className="aspect-[4/3] overflow-hidden border border-border mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl text-center">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Процедуры и цены</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {treatments.map((category, idx) => {
              const Icon = category.icon;
              return (
                <div key={idx} className="bg-muted border border-border p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-8 h-8 text-accent" />
                    <h3 className="text-2xl">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.items.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground py-2 border-b border-border last:border-b-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hours & Info */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-background border border-accent p-8">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-8 h-8 text-accent" />
                <h3 className="text-2xl">Часы работы</h3>
              </div>
              <div className="space-y-3 text-muted-foreground">
                <p>Понедельник - Пятница: 9:00 - 22:00</p>
                <p>Суббота - Воскресенье: 8:00 - 23:00</p>
                <p className="pt-4 text-sm">Последняя запись за 1 час до закрытия</p>
              </div>
            </div>

            <div className="bg-background border border-accent p-8">
              <h3 className="text-2xl mb-4">Spa-пакеты</h3>
              <div className="space-y-4 text-sm">
                <div className="pb-3 border-b border-border">
                  <p className="font-medium mb-1">День релакса</p>
                  <p className="text-muted-foreground mb-2">Массаж 60 мин + Термальная зона + Бассейн</p>
                  <p className="text-accent">12 000 ₽</p>
                </div>
                <div className="pb-3 border-b border-border">
                  <p className="font-medium mb-1">Премиум уход</p>
                  <p className="text-muted-foreground mb-2">Массаж 90 мин + Пилинг + Уход за лицом</p>
                  <p className="text-accent">18 000 ₽</p>
                </div>
                <div>
                  <p className="font-medium mb-1">VIP день</p>
                  <p className="text-muted-foreground mb-2">Все процедуры + Личный спа-консультант</p>
                  <p className="text-accent">35 000 ₽</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">Запись по телефону или в личном кабинете</p>
            <button
              className="px-8 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
              style={{ borderRadius: '2px' }}
            >
              Забронировать процедуру
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
