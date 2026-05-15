import { MapPin, Phone, Mail, Clock, Car, Train } from "lucide-react";
import { useState } from "react";

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative h-96">
        <img
          src="https://images.unsplash.com/photo-1744782996368-dc5b7e697f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
          alt="Contacts"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-6xl text-white">Контакты</h1>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl mb-8">Свяжитесь с нами</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-muted border border-border">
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

              <div className="flex items-start gap-4 p-6 bg-muted border border-border">
                <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2">Телефоны</h4>
                  <p className="text-muted-foreground">
                    Бронирование: +7 (812) 123-45-67<br />
                    Ресепшн: +7 (812) 123-45-68<br />
                    Ресторан: +7 (812) 123-45-69
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-muted border border-border">
                <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2">Email</h4>
                  <p className="text-muted-foreground">
                    info@luxuryhotel.com<br />
                    booking@luxuryhotel.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-muted border border-border">
                <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2">Ресепшн</h4>
                  <p className="text-muted-foreground">Круглосуточно, 24/7</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <div className="h-[500px] bg-muted border border-border overflow-hidden mb-6">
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

      {/* How to Get Here */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Как добраться</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background border border-border p-8">
              <div className="flex items-center gap-3 mb-4">
                <Car className="w-8 h-8 text-accent" />
                <h3 className="text-2xl">На автомобиле</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                От аэропорта Пулково: следуйте по Пулковскому шоссе в сторону центра, затем на Невский проспект.
                Время в пути около 25-30 минут.
              </p>
              <p className="text-sm text-muted-foreground">
                Бесплатная парковка для гостей отеля
              </p>
            </div>

            <div className="bg-background border border-border p-8">
              <div className="flex items-center gap-3 mb-4">
                <Train className="w-8 h-8 text-accent" />
                <h3 className="text-2xl">Общественный транспорт</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Ближайшая станция метро: "Невский проспект" (линии 2 и 3), 5 минут пешком.
                От Московского вокзала: метро или такси, 15 минут.
              </p>
              <p className="text-sm text-muted-foreground">
                Трансфер из аэропорта доступен по запросу
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Форма обратной связи</h2>
          <div className="bg-muted border border-border p-8">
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
                <label className="block text-sm mb-2">Тема</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 bg-input-background border border-border"
                  style={{ borderRadius: '2px' }}
                  placeholder="Тема сообщения"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Сообщение</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 bg-input-background border border-border"
                  style={{ borderRadius: '2px' }}
                  placeholder="Ваше сообщение..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                style={{ borderRadius: '2px' }}
              >
                Отправить
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
