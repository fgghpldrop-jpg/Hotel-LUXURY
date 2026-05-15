import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Combobox, Dialog, Listbox } from "@headlessui/react";
import { 
  User, Calendar, LogOut, ChevronDown, 
  CreditCard, Plus, Trash2, Check, X, Bed, ShieldCheck 
} from "lucide-react"; 
import { useAuth } from "../contexts/AuthContext";
import ServiceDrawer from "../pages/ServiceDrawer"; 

interface PaymentCard {
  id: number;
  type: string;
  last4: string;
  exp: string;
  isDefault: boolean;
}

const popularPreferences = [
  "Ортопедическая подушка", "Температура 22°C", 
  "Дополнительные полотенца", "Завтрак в номер", "Вид на море"
];

const genderOptions = ["Не указан", "Мужской", "Женский"];

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Основные состояния
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState<any[]>([]);
  const [preferences, setPreferences] = useState<string[]>([]);
  const [cards, setCards] = useState<PaymentCard[]>([
    { id: 1, type: 'VISA', last4: '4242', exp: '12/28', isDefault: true }
  ]);

  // Состояния анкеты (замена jQuery UI)
  const [birthDate, setBirthDate] = useState("1990-01-01");
  const [selectedGender, setSelectedGender] = useState(genderOptions[0]);

  // Autocomplete & Dialog States
  const [selectedPref, setSelectedPref] = useState("");
  const [query, setQuery] = useState("");
  const [isAddingPreference, setIsAddingPreference] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogContent, setDialogContent] = useState({ title: "", msg: "", success: true });

  // UI States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardData, setNewCardData] = useState({ number: "", exp: "", type: "VISA" });

  useEffect(() => {
    if (user) {
      const savedBookings = JSON.parse(localStorage.getItem(`userBookings_${user.id}`) || "[]");
      setBookings(savedBookings);
      const savedPrefs = JSON.parse(localStorage.getItem(`userPreferences_${user.id}`) || '["Ортопедическая подушка"]');
      setPreferences(savedPrefs);
    }
  }, [user]);

  // Логика предпочтений
  const addPreference = () => {
    const val = selectedPref || query;
    if (val.trim() && user) {
      if (preferences.includes(val)) {
        setDialogContent({ title: "Внимание", msg: "Это пожелание уже добавлено", success: false });
        setIsDialogOpen(true);
        return;
      }
      const updated = [...preferences, val];
      setPreferences(updated);
      localStorage.setItem(`userPreferences_${user.id}`, JSON.stringify(updated));
      setSelectedPref(""); setQuery(""); setIsAddingPreference(false);
      setDialogContent({ title: "Обновлено", msg: "Ваши предпочтения сохранены", success: true });
      setIsDialogOpen(true);
    }
  };

  // Логика карт
  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCardData.number.length < 16) {
      setDialogContent({ title: "Ошибка", msg: "Неверный формат карты", success: false });
      setIsDialogOpen(true);
      return;
    }
    const newCard: PaymentCard = {
      id: Date.now(),
      type: newCardData.type,
      last4: newCardData.number.slice(-4),
      exp: newCardData.exp || "01/30",
      isDefault: cards.length === 0
    };
    setCards([...cards, newCard]);
    setIsAddingCard(false);
    setNewCardData({ number: "", exp: "", type: "VISA" });
    setDialogContent({ title: "Успешно", msg: "Карта добавлена в кошелек", success: true });
    setIsDialogOpen(true);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pt-12 pb-24 px-6 text-foreground">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-12 border-b border-border pb-8 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-4xl font-light tracking-[0.3em] uppercase">Личный кабинет</h1>
            <p className="text-[10px] uppercase tracking-widest text-accent mt-2 flex items-center gap-2">
              <ShieldCheck size={12} /> Золотой статус резидента
            </p>
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase text-muted-foreground mb-1 tracking-widest">Проведено ночей</p>
            <p className="text-3xl font-light tracking-tighter">{user.nights || 24}</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-1">
            {[
              { id: 'bookings', name: 'Мои бронирования', icon: Calendar },
              { id: 'prefs', name: 'Профиль и данные', icon: User },
              { id: 'billing', name: 'Способы оплаты', icon: CreditCard }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 uppercase text-[10px] tracking-[0.2em] font-bold transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-lg' : 'hover:bg-accent/10'}`}
              >
                <tab.icon size={14} /> {tab.name}
              </button>
            ))}
            <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-4 px-6 py-8 text-muted-foreground hover:text-destructive transition-colors uppercase text-[10px] font-bold tracking-widest">
              <LogOut size={14} /> Выйти из системы
            </button>
          </aside>

          {/* Main Content Areas */}
          <main className="lg:col-span-9">
            
            {/* TAB: BOOKINGS */}
            {activeTab === 'bookings' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-6">
                {bookings.length > 0 ? bookings.map((b) => (
                  <div key={b.id} className="bg-card border border-border flex flex-col md:flex-row group overflow-hidden shadow-sm">
                    <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                      <img src={b.roomImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xl uppercase tracking-widest font-light mb-4">{b.roomName}</h4>
                        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-muted-foreground border-t border-border pt-4">
                          <p>Заезд: <span className="text-foreground">{b.checkIn}</span></p>
                          <p>Выезд: <span className="text-foreground">{b.checkOut}</span></p>
                        </div>
                      </div>
                      <button onClick={() => setIsDrawerOpen(true)} className="mt-6 w-full py-3 border border-border text-[9px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all">Подробнее о номере</button>
                    </div>
                  </div>
                )) : (
                  <div className="p-20 border border-dashed border-border text-center text-[10px] uppercase tracking-widest text-muted-foreground">Активных бронирований не найдено</div>
                )}
              </motion.div>
            )}

            {/* TAB: PROFILE & PREFERENCES (Autocomplete + Modern Form) */}
            {activeTab === 'prefs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                {/* Personal Info (Замена jQuery UI Dropdown & Datepicker) */}
                <section className="p-8 bg-card border border-border space-y-8">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] text-accent font-bold">Личные сведения</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-muted-foreground">Дата рождения (Datepicker)</label>
                      <input 
                        type="date" 
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full bg-input-background border border-border p-3 text-sm outline-none focus:border-accent transition-colors" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-muted-foreground">Пол (Dropdown)</label>
                      <Listbox value={selectedGender} onChange={setSelectedGender}>
                        <div className="relative">
                          <Listbox.Button className="w-full bg-input-background border border-border p-3 text-left text-sm outline-none focus:border-accent flex justify-between items-center">
                            <span className="uppercase tracking-widest">{selectedGender}</span>
                            <ChevronDown size={14} />
                          </Listbox.Button>
                          <Listbox.Options className="absolute z-50 w-full bg-card border border-border mt-1 shadow-2xl">
                            {genderOptions.map((g) => (
                              <Listbox.Option key={g} value={g} className={({active}) => `p-3 text-[10px] uppercase cursor-pointer ${active ? 'bg-accent text-white' : ''}`}>{g}</Listbox.Option>
                            ))}
                          </Listbox.Options>
                        </div>
                      </Listbox>
                    </div>
                  </div>
                </section>

                {/* Preferences (Autocomplete) */}
                <section className="space-y-6">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] text-accent font-bold">Предпочтения (Autocomplete)</h3>
                  <div className="p-8 border border-border bg-card grid md:grid-cols-2 gap-8 shadow-sm">
                    <ul className="space-y-4">
                      {preferences.map((p, i) => (
                        <li key={i} className="flex justify-between items-center text-[11px] uppercase tracking-wider group border-b border-border/50 pb-2">
                          <span className="flex items-center gap-3"><Check size={12} className="text-accent" /> {p}</span>
                          <button onClick={() => {
                            const up = preferences.filter((_, idx) => idx !== i);
                            setPreferences(up);
                            localStorage.setItem(`userPreferences_${user.id}`, JSON.stringify(up));
                          }} className="opacity-0 group-hover:opacity-100 text-destructive transition-all"><Trash2 size={12} /></button>
                        </li>
                      ))}
                    </ul>
                    <div className="border-l border-border pl-8">
                      {isAddingPreference ? (
                        <div className="space-y-4">
                          <Combobox value={selectedPref} onChange={setSelectedPref}>
                            <div className="relative">
                              <Combobox.Input
                                className="w-full bg-input-background border border-border p-3 text-[10px] uppercase tracking-widest outline-none focus:border-accent"
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Начните ввод..."
                              />
                              <Combobox.Options className="absolute z-50 w-full bg-card border border-border shadow-2xl mt-1 overflow-auto max-h-32">
                                {popularPreferences.filter(p => p.toLowerCase().includes(query.toLowerCase())).map(p => (
                                  <Combobox.Option key={p} value={p} className={({active}) => `p-3 text-[9px] uppercase cursor-pointer ${active ? 'bg-accent text-white' : ''}`}>{p}</Combobox.Option>
                                ))}
                              </Combobox.Options>
                            </div>
                          </Combobox>
                          <button onClick={addPreference} className="w-full bg-primary text-white py-3 text-[10px] uppercase font-bold tracking-widest transition-transform active:scale-95">Добавить</button>
                        </div>
                      ) : (
                        <button onClick={() => setIsAddingPreference(true)} className="w-full h-full border border-dashed border-border text-[10px] uppercase font-bold text-accent flex flex-col items-center justify-center gap-4 hover:bg-accent/5 transition-all">
                          <Plus size={24} /> Новое пожелание
                        </button>
                      )}
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {/* TAB: BILLING (Cards Management) */}
            {activeTab === 'billing' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {cards.map(c => (
                  <div key={c.id} className="p-6 border border-border bg-card flex justify-between items-center group shadow-sm">
                    <div className="flex items-center gap-4">
                      <CreditCard className="text-accent" size={18} />
                      <p className="text-xs tracking-[0.4em] font-light">•••• {c.last4} / {c.exp}</p>
                    </div>
                    <button onClick={() => setCards(cards.filter(card => card.id !== c.id))} className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                  </div>
                ))}

                {isAddingCard ? (
                  <motion.form initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSaveCard} className="p-8 border border-accent bg-card space-y-4 shadow-xl">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 space-y-2">
                        <label className="text-[9px] uppercase tracking-widest text-muted-foreground">Номер банковской карты</label>
                        <input type="text" maxLength={16} value={newCardData.number} onChange={(e) => setNewCardData({...newCardData, number: e.target.value})} className="w-full bg-input-background border border-border p-3 text-xs outline-none focus:border-accent tracking-widest" placeholder="0000 0000 0000 0000" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-widest text-muted-foreground">Срок действия</label>
                        <input type="text" value={newCardData.exp} onChange={(e) => setNewCardData({...newCardData, exp: e.target.value})} className="w-full bg-input-background border border-border p-3 text-xs outline-none focus:border-accent" placeholder="ММ/ГГ" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-widest text-muted-foreground">Платёжная система</label>
                        <select value={newCardData.type} onChange={(e) => setNewCardData({...newCardData, type: e.target.value})} className="w-full bg-input-background border border-border p-3 text-xs outline-none">
                          <option value="VISA">VISA</option>
                          <option value="MASTERCARD">MASTERCARD</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-4 pt-4">
                      <button type="submit" className="flex-1 bg-primary text-white py-3 text-[10px] uppercase font-bold tracking-widest shadow-md">Привязать карту</button>
                      <button type="button" onClick={() => setIsAddingCard(false)} className="px-6 border border-border text-[10px] uppercase tracking-widest">Отмена</button>
                    </div>
                  </motion.form>
                ) : (
                  <button onClick={() => setIsAddingCard(true)} className="w-full py-10 border border-dashed border-border text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:text-accent hover:border-accent hover:bg-accent/5 transition-all">+ Добавить метод оплаты</button>
                )}
              </motion.div>
            )}
          </main>
        </div>
      </div>

      {/* GLOBAL MODERN DIALOG (Success/Error Message) */}
      <AnimatePresence>
        {isDialogOpen && (
          <Dialog static as={motion.div} open={isDialogOpen} onClose={() => setIsDialogOpen(false)} className="relative z-[100]">
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/90 backdrop-blur-md" />
            <div className="fixed inset-0 flex items-center justify-center p-4 text-center">
              <Dialog.Panel as={motion.div} initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.9, opacity:0}} className="bg-background border border-border p-12 max-w-sm w-full shadow-2xl">
                <div className={`w-16 h-16 mx-auto mb-6 border flex items-center justify-center ${dialogContent.success ? 'border-accent' : 'border-destructive'}`}>
                  {dialogContent.success ? <Check size={28} className="text-accent" /> : <X size={28} className="text-destructive" />}
                </div>
                <Dialog.Title className="text-xl font-light uppercase tracking-[0.3em] mb-4">{dialogContent.title}</Dialog.Title>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-8 leading-relaxed">{dialogContent.msg}</p>
                <button onClick={() => setIsDialogOpen(false)} className="w-full py-4 bg-primary text-white text-[10px] uppercase font-bold tracking-widest hover:bg-primary/90 transition-all">Подтвердить</button>
              </Dialog.Panel>
            </div>
          </Dialog>
        )}
      </AnimatePresence>

      {/* SIDE DRAWER FOR BOOKING DETAILS */}
      <ServiceDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Детали бронирования">
        <div className="p-8 space-y-8">
           <div className="aspect-video bg-muted overflow-hidden">
              <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Room" />
           </div>
           <div className="space-y-4">
              <p className="text-[10px] uppercase text-accent font-bold tracking-widest border-b border-border pb-2">Размещение</p>
              <h5 className="text-xl uppercase tracking-widest font-light">Presidential Suite #402</h5>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Питание: <span className="text-foreground block mt-1">UAI</span></div>
                <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Гости: <span className="text-foreground block mt-1">2 Взрослых</span></div>
              </div>
           </div>
           <button className="w-full py-4 bg-primary text-white text-[10px] uppercase font-bold tracking-widest">Связаться с консьержем</button>
        </div>
      </ServiceDrawer>
    </div>
  );
}