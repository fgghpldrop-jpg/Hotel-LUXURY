import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Check } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner";

const steps = ["Выбор номера", "Данные гостей", "Оплата"];

const rooms = [
  { id: "standard", name: "Стандарт", price: 15000, image: "https://images.unsplash.com/photo-1731336478850-6bce7235e320?w=400" },
  { id: "luxury", name: "Люкс", price: 35000, image: "https://images.unsplash.com/photo-1776763255197-495b343d5a33?w=400" },
  { id: "family", name: "Семейный", price: 25000, image: "https://images.unsplash.com/photo-1776761363365-ad83248b93df?w=400" },
];

// Доступные акции
const promotions = [
  { id: "earlybird", name: "Раннее бронирование", discount: 20, code: "EARLYBIRD", description: "Скидка 20% при бронировании за 30 дней" },
  { id: "weekend", name: "Выходные", discount: 15, code: "WEEKEND", description: "Скидка 15% на проживание в выходные" },
  { id: "longstay", name: "Длительное проживание", discount: 25, code: "LONGSTAY", description: "Скидка 25% при бронировании от 5 ночей" },
  { id: "summer2025", name: "Лето 2025", discount: 30, code: "SUMMER2025", description: "Летняя акция - скидка 30%" },
];

export default function Booking() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState("");
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    breakfast: false,
    transfer: false,
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCVV: "",
  });

  // Состояние для акций и карт
  const [selectedPromotion, setSelectedPromotion] = useState<string>("");
  const [savedCards, setSavedCards] = useState<Array<{id: string, number: string, name: string, expiry: string}>>([]);
  const [selectedCardId, setSelectedCardId] = useState<string>("");

  // Динамические шаги в зависимости от авторизации
  const bookingSteps = isAuthenticated 
    ? ["Выбор номера", "Оплата"] 
    : ["Выбор номера", "Данные гостей", "Оплата"];

  useEffect(() => {
    // Если пользователь не авторизован, редирект на страницу авторизации
    if (!isAuthenticated) {
      navigate('/auth');
    }
    
    // Если пользователь авторизован, заполняем данные из профиля
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone || "",
      }));
      
      // Загружаем сохраненные карты пользователя
      const userCards = JSON.parse(localStorage.getItem(`userCards_${user.id}`) || "[]");
      setSavedCards(userCards);
    }
  }, [isAuthenticated, user, navigate]);

  // Функция расчета скидки
  const calculateDiscount = () => {
    if (!selectedRoomData || !selectedPromotion) return 0;
    const promotion = promotions.find(p => p.id === selectedPromotion);
    if (!promotion) return 0;
    const basePrice = selectedRoomData.price;
    return Math.round(basePrice * (promotion.discount / 100));
  };

  // Применение сохраненной карты
  const applySavedCard = (cardId: string) => {
    const card = savedCards.find(c => c.id === cardId);
    if (card) {
      setFormData(prev => ({
        ...prev,
        cardNumber: card.number,
        cardName: card.name,
        cardExpiry: card.expiry,
      }));
      setSelectedCardId(cardId);
    }
  };

  const handleConfirmBooking = () => {
    if (!selectedRoomData || !user) return;

    const totalPrice = selectedRoomData.price +
      (formData.breakfast ? 1500 : 0) +
      (formData.transfer ? 3000 : 0) -
      calculateDiscount();

    const newBooking = {
      id: Date.now().toString(),
      roomName: selectedRoomData.name,
      roomImage: selectedRoomData.image,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      totalPrice,
      status: "Подтверждено",
      date: new Date().toLocaleDateString('ru-RU'),
    };

    // Сохраняем бронирование в localStorage пользователя
    const existingBookings = JSON.parse(localStorage.getItem(`userBookings_${user.id}`) || "[]");
    localStorage.setItem(`userBookings_${user.id}`, JSON.stringify([newBooking, ...existingBookings]));

    // Показываем уведомление
    toast.success("Бронирование успешно подтверждено!", {
      description: `Номер ${selectedRoomData.name} забронирован на ${formData.checkIn}`,
      duration: 5000,
    });

    // Перенаправляем в профиль
    setTimeout(() => {
      navigate('/profile');
    }, 1500);
  };

  const selectedRoomData = rooms.find((r) => r.id === selectedRoom);

  // Упрощенная логика отображения шагов
  const isRoomStep = currentStep === 0;
  const isGuestStep = !isAuthenticated && currentStep === 1;
  const isPaymentStep = (isAuthenticated && currentStep === 1) || (!isAuthenticated && currentStep === 2);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-96">
        <img
          src="https://images.unsplash.com/photo-1775866914943-ba1415a35afc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
          alt="Booking"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-6xl text-white">Бронирование</h1>
        </div>
      </section>

      {/* Stepper */}
      <section className="py-8 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            {bookingSteps.map((step, idx) => (
              <div key={idx} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 flex items-center justify-center border-2 ${
                      idx <= currentStep
                        ? "bg-accent text-background border-accent"
                        : "border-border text-muted-foreground"
                    }`}
                    style={{ borderRadius: '2px' }}
                  >
                    {idx < currentStep ? <Check className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={idx <= currentStep ? "text-foreground" : "text-muted-foreground"}>
                    {step}
                  </span>
                </div>
                {idx < bookingSteps.length - 1 && (
                  <div className="flex-1 mx-4">
                    <div className={`h-0.5 ${idx < currentStep ? "bg-accent" : "bg-border"}`}></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Step 1: Room Selection */}
          {isRoomStep && (
            <div>
              <h2 className="text-4xl mb-8">Выберите номер</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm mb-2 text-foreground">Заезд</label>
                  <input
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                    style={{ borderRadius: '2px', color: 'inherit' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-foreground">Выезд</label>
                  <input
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                    style={{ borderRadius: '2px', color: 'inherit' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room.id)}
                    className={`cursor-pointer border-2 p-4 transition-all duration-300 ${
                      selectedRoom === room.id
                        ? "border-accent bg-accent/5"
                        : "border-border hover:border-accent/50 bg-card"
                    }`}
                    style={{ borderRadius: '2px' }}
                  >
                    <img src={room.image} alt={room.name} className="w-full aspect-video object-cover mb-4" />
                    <h3 className="text-xl mb-2 text-foreground">{room.name}</h3>
                    <p className="text-2xl text-accent">{room.price.toLocaleString()} ₽</p>
                    <p className="text-sm text-muted-foreground">за ночь</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Guest Data - только если не авторизован */}
          {isGuestStep && (
            <div>
              <h2 className="text-4xl mb-8">Данные гостей</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm mb-2 text-foreground">Имя</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-foreground">Фамилия</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-foreground">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-foreground">Телефон</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                    style={{ borderRadius: '2px' }}
                  />
                </div>
              </div>

              <div className="bg-muted p-6 border border-border mb-6">
                <h3 className="text-xl mb-4">Дополнительные услуги</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.breakfast}
                      onChange={(e) => setFormData({ ...formData, breakfast: e.target.checked })}
                      className="w-5 h-5"
                    />
                    <span>Завтрак (1500 ₽ / день)</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.transfer}
                      onChange={(e) => setFormData({ ...formData, transfer: e.target.checked })}
                      className="w-5 h-5"
                    />
                    <span>Трансфер из аэропорта (3000 ₽)</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {isPaymentStep && (
            <div>
              <h2 className="text-4xl mb-8">Оплата</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  {/* Блок выбора акции */}
                  <div>
                    <h3 className="text-xl mb-4 flex items-center gap-2">
                      <span className="text-accent">★</span> Выберите акцию
                    </h3>
                    <div className="space-y-3">
                      {promotions.map((promo) => (
                        <div
                          key={promo.id}
                          onClick={() => setSelectedPromotion(selectedPromotion === promo.id ? "" : promo.id)}
                          className={`p-4 border-2 cursor-pointer transition-all duration-300 ${
                            selectedPromotion === promo.id
                              ? "border-accent bg-accent/10"
                              : "border-border hover:border-accent/50 bg-card"
                          }`}
                          style={{ borderRadius: '2px' }}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-bold text-foreground">{promo.name}</p>
                              <p className="text-sm text-muted-foreground">{promo.description}</p>
                            </div>
                            <span className="text-accent font-bold text-lg">-{promo.discount}%</span>
                          </div>
                          {selectedPromotion === promo.id && (
                            <div className="mt-2 text-sm text-accent">
                              ✓ Акция применена
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Блок выбора сохраненной карты */}
                  {savedCards.length > 0 && (
                    <div>
                      <h3 className="text-xl mb-4">Сохраненные карты</h3>
                      <div className="space-y-3">
                        {savedCards.map((card) => (
                          <div
                            key={card.id}
                            onClick={() => applySavedCard(card.id)}
                            className={`p-4 border-2 cursor-pointer transition-all duration-300 ${
                              selectedCardId === card.id
                                ? "border-accent bg-accent/10"
                                : "border-border hover:border-accent/50 bg-card"
                            }`}
                            style={{ borderRadius: '2px' }}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">💳</span>
                                <div>
                                  <p className="font-medium">{card.number}</p>
                                  <p className="text-sm text-muted-foreground">{card.name}</p>
                                </div>
                              </div>
                              {selectedCardId === card.id && (
                                <span className="text-accent">✓</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Данные карты */}
                  <div>
                    <h3 className="text-xl mb-4">Данные карты</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm mb-2 text-foreground">Номер карты</label>
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                          style={{ borderRadius: '2px' }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2 text-foreground">Имя на карте</label>
                        <input
                          type="text"
                          value={formData.cardName}
                          onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                          placeholder="IVAN IVANOV"
                          className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                          style={{ borderRadius: '2px' }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2 text-foreground">Срок действия</label>
                          <input
                            type="text"
                            value={formData.cardExpiry}
                            onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                            placeholder="MM/YY"
                            className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                            style={{ borderRadius: '2px' }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm mb-2 text-foreground">CVV</label>
                          <input
                            type="text"
                            value={formData.cardCVV}
                            onChange={(e) => setFormData({ ...formData, cardCVV: e.target.value })}
                            placeholder="123"
                            className="w-full px-4 py-2 bg-input-background border border-border text-foreground placeholder-foreground"
                            style={{ borderRadius: '2px' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Итоговый блок */}
                <div className="bg-muted p-6 border border-accent h-fit">
                  <h3 className="text-2xl mb-6">Итого</h3>
                  {selectedRoomData && (
                    <div className="space-y-3">
                      <div className="flex justify-between pb-2 border-b border-border">
                        <span>{selectedRoomData.name}</span>
                        <span>{selectedRoomData.price.toLocaleString()} ₽</span>
                      </div>
                      {formData.breakfast && (
                        <div className="flex justify-between pb-2 border-b border-border">
                          <span>Завтрак</span>
                          <span>1 500 ₽</span>
                        </div>
                      )}
                      {formData.transfer && (
                        <div className="flex justify-between pb-2 border-b border-border">
                          <span>Трансфер</span>
                          <span>3 000 ₽</span>
                        </div>
                      )}
                      {selectedPromotion && calculateDiscount() > 0 && (
                        <div className="flex justify-between pb-2 border-b border-accent text-accent">
                          <span>Акция ({promotions.find(p => p.id === selectedPromotion)?.name})</span>
                          <span>-{calculateDiscount().toLocaleString()} ₽</span>
                        </div>
                      )}
                      <div className="flex justify-between pt-3 text-xl border-t-2 border-border">
                        <span className="font-bold">Итого к оплате:</span>
                        <span className="text-accent font-bold">
                          {(
                            selectedRoomData.price +
                            (formData.breakfast ? 1500 : 0) +
                            (formData.transfer ? 3000 : 0) -
                            calculateDiscount()
                          ).toLocaleString()}{" "}
                          ₽
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-6 py-3 border border-border hover:border-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              style={{ borderRadius: '2px' }}
            >
              Назад
            </button>
            {currentStep < bookingSteps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={currentStep === 0 && !selectedRoom}
                className="px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                style={{ borderRadius: '2px' }}
              >
                Далее
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleConfirmBooking}
                className="px-6 py-3 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors"
                style={{ borderRadius: '2px' }}
              >
                Подтвердить бронирование
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
