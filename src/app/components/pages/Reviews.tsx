import { useState } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Александра Петрова",
    country: "Россия, Москва",
    rating: 5,
    date: "Апрель 2026",
    text: "Потрясающий отель! Безупречный сервис от момента заезда до выезда. Номер был идеально чистым, персонал невероятно внимательный. Особенно впечатлил ресторан - каждое блюдо было произведением искусства. Обязательно вернемся!",
    scores: { clean: 5, comfort: 5, staff: 5, location: 5 },
  },
  {
    name: "James Mitchell",
    country: "USA, New York",
    rating: 5,
    date: "March 2026",
    text: "Outstanding experience from start to finish. The luxury suite exceeded all expectations with panoramic city views. The spa facilities are world-class. Staff went above and beyond to accommodate our requests. Highly recommended!",
    scores: { clean: 5, comfort: 5, staff: 5, location: 5 },
  },
  {
    name: "Marie Dubois",
    country: "France, Paris",
    rating: 5,
    date: "Mars 2026",
    text: "Un hôtel magnifique avec une attention exceptionnelle aux détails. Le spa est incroyable et le restaurant propose une cuisine raffinée. L'emplacement est parfait pour découvrir la ville. Service impeccable!",
    scores: { clean: 5, comfort: 5, staff: 5, location: 5 },
  },
  {
    name: "Дмитрий Соколов",
    country: "Россия, Санкт-Петербург",
    rating: 5,
    date: "Май 2026",
    text: "Отличный выбор для деловой поездки. Конференц-зал оснащен по последнему слову техники, персонал помог организовать все на высшем уровне. Номер удобный, завтрак разнообразный. Рекомендую!",
    scores: { clean: 5, comfort: 5, staff: 5, location: 5 },
  },
];

const overallScores = {
  clean: 4.9,
  comfort: 5.0,
  staff: 5.0,
  location: 4.8,
};

export default function Reviews() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    rating: 5,
    text: "",
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative h-96">
        <img
          src="https://images.unsplash.com/photo-1758714919725-d2740fc99f14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
          alt="Reviews"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-6xl text-white">Отзывы гостей</h1>
        </div>
      </section>

      {/* Overall Rating */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-7xl text-accent mb-2">4.9</div>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-muted-foreground">на основе 1,247 отзывов</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span>Чистота</span>
                <span className="text-accent">{overallScores.clean}</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${(overallScores.clean / 5) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span>Комфорт</span>
                <span className="text-accent">{overallScores.comfort}</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${(overallScores.comfort / 5) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span>Персонал</span>
                <span className="text-accent">{overallScores.staff}</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${(overallScores.staff / 5) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span>Расположение</span>
                <span className="text-accent">{overallScores.location}</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${(overallScores.location / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews List */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl mb-12">Отзывы</h2>
          <div className="space-y-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-muted border border-border p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="mb-1">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.country}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex mb-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add Review Form */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Оставить отзыв</h2>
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

              <div>
                <label className="block text-sm mb-2">Страна / Город</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border"
                  style={{ borderRadius: '2px' }}
                  placeholder="Россия, Москва"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Оценка</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="p-1"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= formData.rating
                            ? "fill-accent text-accent"
                            : "text-border"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Ваш отзыв</label>
                <textarea
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 bg-input-background border border-border"
                  style={{ borderRadius: '2px' }}
                  placeholder="Поделитесь своими впечатлениями о пребывании в нашем отеле..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                style={{ borderRadius: '2px' }}
              >
                Отправить отзыв
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
