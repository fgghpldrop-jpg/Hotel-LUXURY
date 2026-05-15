import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Wifi,
  Coffee,
  Utensils,
  Waves,
  Dumbbell,
  ParkingCircle,
  Star,
  MapPin,
  Calendar,
  Users,
} from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1775866914943-ba1415a35afc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc4NDA4MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1776763018972-588e27bf6511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1758714919725-d2740fc99f14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc4NDA4MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
];

const rooms = [
  {
    title: "Стандарт",
    image: "https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "15 000",
    description: "Уютный номер с современными удобствами",
    link: "/rooms/standard",
  },
  {
    title: "Люкс",
    image: "https://images.unsplash.com/photo-1776763255197-495b343d5a33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "35 000",
    description: "Просторный номер с панорамным видом",
    link: "/rooms/luxury",
  },
  {
    title: "Семейный",
    image: "https://images.unsplash.com/photo-1776761363365-ad83248b93df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bHV4dXJ5JTIwaG90ZWwlMjByb29tJTIwYmVkfGVufDF8fHx8MTc3ODI2NzQwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "25 000",
    description: "Идеальный выбор для семейного отдыха",
    link: "/rooms/family",
  },
];

const services = [
  { icon: Wifi, title: "Wi-Fi", description: "Бесплатный высокоскоростной интернет" },
  { icon: Coffee, title: "Завтрак", description: "Изысканный континентальный завтрак" },
  { icon: Utensils, title: "Ресторан", description: "Изысканная кухня от шеф-повара" },
  { icon: Waves, title: "Спа", description: "Wellness & релаксация" },
  { icon: Dumbbell, title: "Фитнес", description: "Современный тренажерный зал" },
  { icon: ParkingCircle, title: "Парковка", description: "Бесплатная охраняемая парковка" },
];

const promotions = [
  {
    title: "Романтический уик-энд",
    discount: "-30%",
    description: "Скидка 30% на 2 ночи для пар",
    validUntil: "До 31 июля 2026",
  },
  {
    title: "Летний отдых",
    discount: "-25%",
    description: "Бронируйте 5 ночей, платите за 4",
    validUntil: "До 15 августа 2026",
  },
  {
    title: "Бизнес-путешественник",
    discount: "-20%",
    description: "Специальная цена для корпоративных гостей",
    validUntil: "Постоянно",
  },
];

const reviews = [
  {
    name: "Александра П.",
    country: "Россия",
    rating: 5,
    text: "Потрясающий отель! Безупречный сервис, роскошные номера и изысканная кухня. Обязательно вернемся.",
  },
  {
    name: "James M.",
    country: "США",
    rating: 5,
    text: "Outstanding experience from start to finish. The staff went above and beyond to make our stay memorable.",
  },
  {
    name: "Marie D.",
    country: "Франция",
    rating: 5,
    text: "Un hôtel magnifique avec une attention exceptionnelle aux détails. Le spa est incroyable!",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPromo, setCurrentPromo] = useState(0);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div>
      <style>
  {`
    /* Убираем стандартную иконку календаря */
    input[type="date"]::-webkit-calendar-picker-indicator {
        background: transparent;
        bottom: 0;
        color: transparent;
        cursor: pointer;
        height: auto;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        width: auto;
        z-index: 10;
    }

    input[type="date"] {
        position: relative;
        appearance: none;
        -webkit-appearance: none;
    }

    /* Анимация золота */
    @keyframes gold-shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    .luxury-shimmer {
      background: linear-gradient(to right, #bf953f 20%, #fcf6ba 40%, #b38728 50%, #fbf5b7 60%, #bf953f 80%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: gold-shimmer 5s linear infinite;
    }
  `}
</style>
      {/* Hero Section with Slider */}
      <section className="relative h-screen flex items-center justify-center">
        {heroImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={img} alt={`Hero ${idx + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ))}

{/* Идеально выровненный баннер */}
<div className="absolute inset-0 flex items-center justify-center z-10 p-4">
  <div className="text-center p-10 md:p-14 border-4 border-[#d4af37]/30 bg-black/40 backdrop-blur-md" 
       style={{ 
         borderRadius: '2px',
         marginBottom: '200px' // Жесткий отступ снизу, чтобы поднять над формой
       }}>
    <p className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-[#d4af37] mb-6 font-bold">
      No Cap Luxury
    </p>
    <h1 className="text-5xl md:text-7xl font-light tracking-[0.3em] uppercase luxury-shimmer select-none leading-tight">
      Done is better <br /> than perfect
    </h1>
    <div className="mt-8 flex items-center justify-center gap-4">
      <div className="h-[1px] w-12 bg-[#d4af37]/40"></div>
      <span className="text-[9px] uppercase tracking-[0.5em] text-white/60">Luxury estate</span>
      <div className="h-[1px] w-12 bg-[#d4af37]/40"></div>
    </div>
  </div>
</div>

        {/* Hero Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/30 p-3 hover:bg-black/50 transition-colors z-20"
          style={{ borderRadius: '2px' }}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/30 p-3 hover:bg-black/50 transition-colors z-20"
          style={{ borderRadius: '2px' }}
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Quick Booking Form */}
        <div className="absolute inset-x-0 bottom-12 z-20 px-4">
          <div className="max-w-4xl mx-auto bg-background/95 backdrop-blur-sm p-6 border border-accent">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm mb-2">Заезд</label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-2">Заезд</label>
                <div className="relative"> {/* Контейнер должен быть relative */}
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-input-background border border-border appearance-none" 
                    style={{ borderRadius: '2px' }}
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none z-0" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-2">Гости</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  >
                    <option>1 гость</option>
                    <option>2 гостя</option>
                    <option>3 гостя</option>
                    <option>4 гостя</option>
                  </select>
                  <Users className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" />
                </div>
              </div>
              <div className="flex items-end">
                <Link
                  to="/booking"
                  className="w-full px-6 py-2 bg-primary text-primary-foreground text-center border border-primary hover:bg-primary/90 transition-colors"
                  style={{ borderRadius: '2px' }}
                >
                  Проверить доступность
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl mb-6">Добро пожаловать в LUXURY</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Мы создали пространство, где элегантность встречается с комфортом, а безупречный сервис
            становится искусством. Каждая деталь нашего отеля продумана так, чтобы ваше пребывание
            стало незабываемым опытом роскоши и умиротворения.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-4xl text-accent mb-2">125</div>
              <div className="text-sm text-muted-foreground">Номеров</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Консьерж-сервис</div>
            </div>
            <div className="text-center">
              <div className="text-4xl text-accent mb-2">5★</div>
              <div className="text-sm text-muted-foreground">Рейтинг</div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Наши номера</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rooms.map((room, idx) => (
              <div
                key={idx}
                className="bg-background border border-border overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl mb-2">{room.title}</h3>
                  <p className="text-muted-foreground mb-4">{room.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-muted-foreground">от </span>
                      <span className="text-2xl text-accent">{room.price}</span>
                      <span className="text-sm text-muted-foreground"> ₽/ночь</span>
                    </div>
                    <Link
                      to={room.link}
                      className="px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      style={{ borderRadius: '2px' }}
                    >
                      Подробнее
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Услуги отеля</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="flex items-start gap-4 p-6 border border-border hover:border-accent transition-colors">
                  <Icon className="w-8 h-8 text-accent flex-shrink-0" />
                  <div>
                    <h4 className="mb-2">{service.title}</h4>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promotions Slider */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Специальные предложения</h2>
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentPromo * 100}%)` }}
              >
                {promotions.map((promo, idx) => (
                  <div key={idx} className="w-full flex-shrink-0 px-4">
                    <div className="bg-background border border-accent p-8 text-center">
                      <div className="text-6xl text-accent mb-4">{promo.discount}</div>
                      <h3 className="text-2xl mb-4">{promo.title}</h3>
                      <p className="text-muted-foreground mb-4">{promo.description}</p>
                      <p className="text-sm text-accent">{promo.validUntil}</p>
                      <Link
                        to="/promotions"
                        className="inline-block mt-6 px-6 py-2 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                        style={{ borderRadius: '2px' }}
                      >
                        Узнать больше
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => setCurrentPromo((prev) => (prev - 1 + promotions.length) % promotions.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 text-foreground bg-background border border-border p-2 hover:bg-muted transition-colors"
              style={{ borderRadius: '2px' }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentPromo((prev) => (prev + 1) % promotions.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 text-foreground bg-background border border-border p-2 hover:bg-muted transition-colors"
              style={{ borderRadius: '2px' }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Расположение</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-muted border border-border p-8">
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2">Адрес</h4>
                  <p className="text-muted-foreground">
                    Невский проспект, 100<br />
                    Санкт-Петербург, 191025<br />
                    Россия
                  </p>
                </div>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>• 5 минут от станции метро</p>
                <p>• 15 минут от аэропорта Пулково</p>
                <p>• 3 минуты пешком до Эрмитажа</p>
              </div>
            </div>
            <div className="h-96 bg-muted border border-border overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1998.5924063491584!2d30.3141!3d59.9311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTnCsDU1JzUyLjAiTiAzMMKwMTgnNTAuOCJF!5e0!3m2!1sen!2sru!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Carousel */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Отзывы гостей</h2>
          <div className="relative">
            <div className="bg-background border border-border p-8">
              <div className="flex justify-center mb-4">
                {[...Array(reviews[currentReview].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg text-center mb-6 italic">"{reviews[currentReview].text}"</p>
              <div className="text-center">
                <p className="font-medium">{reviews[currentReview].name}</p>
                <p className="text-sm text-muted-foreground">{reviews[currentReview].country}</p>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentReview(idx)}
                  className={`w-2 h-2 ${
                    idx === currentReview ? "bg-accent" : "bg-border"
                  }`}
                  style={{ borderRadius: '2px' }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}