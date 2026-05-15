import { Calendar, Tag, Gift } from "lucide-react";

const promotions = [
  {
    title: "Романтический уик-энд",
    discount: "-30%",
    description: "Специальное предложение для пар: скидка 30% на 2 ночи в номере категории Люкс",
    details: [
      "Приветственное шампанское и клубника",
      "Романтический ужин при свечах",
      "Спа-процедура для двоих",
      "Поздний выезд до 15:00",
    ],
    validUntil: "До 31 июля 2026",
    code: "ROMANCE30",
  },
  {
    title: "Летний отдых",
    discount: "-25%",
    description: "Бронируйте 5 ночей и платите только за 4. Идеально для летнего отпуска",
    details: [
      "Бесплатный трансфер из аэропорта",
      "Ежедневный завтрак включен",
      "Бесплатный доступ в спа-центр",
      "Скидка 15% в ресторане",
    ],
    validUntil: "До 15 августа 2026",
    code: "SUMMER25",
  },
  {
    title: "Бизнес-путешественник",
    discount: "-20%",
    description: "Специальная цена для корпоративных гостей и частых путешественников",
    details: [
      "Бесплатный Wi-Fi Premium",
      "Поздний выезд до 14:00",
      "Доступ в Executive Lounge",
      "Бесплатная парковка",
    ],
    validUntil: "Постоянно",
    code: "BUSINESS20",
  },
  {
    title: "Ранее бронирование",
    discount: "-15%",
    description: "Забронируйте за 30 дней и получите скидку 15% на любой тип номера",
    details: [
      "Бесплатная отмена за 7 дней",
      "Гарантия лучшей цены",
      "Апгрейд номера (при наличии)",
      "Welcome drink при заезде",
    ],
    validUntil: "Круглый год",
    code: "EARLY15",
  },
];

export default function Promotions() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-96">
        <img
          src="https://images.unsplash.com/photo-1776763255197-495b343d5a33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
          alt="Promotions"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl mb-4">Специальные предложения</h1>
            <p className="text-xl">Эксклюзивные акции для наших гостей</p>
          </div>
        </div>
      </section>

      {/* Promotions Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {promotions.map((promo, idx) => (
              <div key={idx} className="bg-muted border border-accent p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl mb-2">{promo.title}</h2>
                    <p className="text-muted-foreground">{promo.description}</p>
                  </div>
                  <div className="text-5xl text-accent flex-shrink-0 ml-4">{promo.discount}</div>
                </div>

                <div className="my-6 py-6 border-y border-border">
                  <h4 className="mb-3 flex items-center gap-2">
                    <Gift className="w-5 h-5 text-accent" />
                    Что входит
                  </h4>
                  <ul className="space-y-2">
                    {promo.details.map((detail, i) => (
                      <li key={i} className="text-sm text-muted-foreground">• {detail}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-accent" />
                    {promo.validUntil}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Tag className="w-4 h-4 text-accent" />
                    <code className="px-2 py-1 bg-accent/10 text-accent">{promo.code}</code>
                  </div>
                </div>

                <button
                  className="w-full mt-6 px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                  style={{ borderRadius: '2px' }}
                >
                  Активировать предложение
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
