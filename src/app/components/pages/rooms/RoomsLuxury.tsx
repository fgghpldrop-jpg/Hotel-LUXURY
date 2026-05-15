import { Link } from "react-router-dom";
import { Wifi, Coffee, Tv, Lock, Wind, BedDouble, Maximize2, Eye, Bath, Armchair } from "lucide-react";

const features = [
  { icon: Wifi, label: "Wi-Fi Premium" },
  { icon: Coffee, label: "Мини-бар Premium" },
  { icon: Tv, label: "Smart TV 65\"" },
  { icon: Lock, label: "Сейф" },
  { icon: Wind, label: "Климат-контроль" },
  { icon: BedDouble, label: "King-size кровать" },
  { icon: Bath, label: "Джакузи" },
  { icon: Armchair, label: "Гостиная зона" },
];

const specs = [
  { label: "Площадь", value: "55 м²" },
  { label: "Вид", value: "Панорамный вид на город" },
  { label: "Вместимость", value: "2-3 гостя" },
  { label: "Кровать", value: "King-size Premium" },
];

const gallery = [
  "https://images.unsplash.com/photo-1776763255197-495b343d5a33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1776763018972-588e27bf6511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1742039953129-e4edcc82d319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1759221778524-69d10f928aed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
];

export default function RoomsLuxury() {
  return (
    <div>
      {/* Hero Image */}
      <section className="relative h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1776763018972-588e27bf6511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzc4MjY3NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury Suite"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl mb-2">Люкс</h1>
            <p className="text-xl">Просторный номер с панорамным видом</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Description and Features */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl mb-4">Описание номера</h2>
              <p className="text-muted-foreground leading-relaxed">
                Наш люкс-номер — это воплощение роскоши и комфорта. Просторные 55 м² включают спальню,
                отдельную гостиную зону и роскошную ванную комнату с джакузи. Панорамные окна от пола до
                потолка открывают захватывающий вид на город. Изысканный интерьер с дизайнерской мебелью
                и произведениями искусства создает атмосферу эксклюзивности.
              </p>
            </div>

            <div>
              <h3 className="text-2xl mb-6">Оснащение номера</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <Icon className="w-6 h-6 text-accent" />
                      <span className="text-sm">{feature.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-2xl mb-6">Параметры</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-muted border border-border">
                    {spec.label === "Площадь" && <Maximize2 className="w-5 h-5 text-accent" />}
                    {spec.label === "Вид" && <Eye className="w-5 h-5 text-accent" />}
                    {spec.label === "Вместимость" && <BedDouble className="w-5 h-5 text-accent" />}
                    {spec.label === "Кровать" && <BedDouble className="w-5 h-5 text-accent" />}
                    <div>
                      <div className="text-sm text-muted-foreground">{spec.label}</div>
                      <div className="font-medium">{spec.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-accent/10 border border-accent p-6">
              <h3 className="text-xl mb-3">Дополнительные привилегии</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Приветственное шампанское и фрукты</li>
                <li>• Персональный консьерж</li>
                <li>• Поздний выезд до 16:00</li>
                <li>• Бесплатный доступ в Executive Lounge</li>
                <li>• Трансфер из/в аэропорт</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl mb-6">Фотогалерея</h3>
              <div className="grid grid-cols-2 gap-4">
                {gallery.map((img, idx) => (
                  <div key={idx} className="aspect-video overflow-hidden border border-border">
                    <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div>
            <div className="sticky top-24 bg-muted border border-accent p-6">
              <div className="mb-6">
                <div className="text-sm text-muted-foreground mb-1">Цена от</div>
                <div className="text-4xl text-accent">35 000 ₽</div>
                <div className="text-sm text-muted-foreground">за ночь</div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm mb-2">Заезд</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Выезд</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Гости</label>
                  <select
                    className="w-full px-4 py-2 bg-input-background border border-border"
                    style={{ borderRadius: '2px' }}
                  >
                    <option>1 гость</option>
                    <option>2 гостя</option>
                    <option>3 гостя</option>
                  </select>
                </div>
              </div>

              <Link
                to="/booking"
                className="block w-full px-6 py-3 bg-primary text-primary-foreground text-center border border-primary hover:bg-primary/90 transition-colors mb-3"
                style={{ borderRadius: '2px' }}
              >
                Забронировать
              </Link>

              <p className="text-xs text-center text-muted-foreground">
                Бесплатная отмена за 48 часов до заезда
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
