import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Play, Pause, ArrowRight, ArrowLeft, Plus, X, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Импорты для реализации Draggable и Sortable
import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent
} from "@dnd-kit/core";
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  rectSortingStrategy, 
  useSortable 
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// --- Вспомогательный компонент для элемента галереи ---
function SortableImage({ url, id, index, onRemove, onSelect }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group border-2 transition-all duration-200 ${
        isDragging ? "border-accent shadow-2xl scale-105" : "border-border bg-card"
      } p-2 shadow-sm`}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(id); }}
        className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-white rounded-full z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X className="w-4 h-4" />
      </button>

      <div 
        {...attributes} 
        {...listeners} 
        className="cursor-grab active:cursor-grabbing overflow-hidden"
      >
        <img
          src={url}
          alt={`Gallery ${index}`}
          className="w-full aspect-square object-cover pointer-events-none"
        />
      </div>

      <button 
        onClick={() => onSelect(url)}
        className="absolute bottom-4 right-4 p-2 bg-black/50 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Maximize2 className="w-4 h-4" />
      </button>

      <div className="text-center mt-2 text-[10px] uppercase tracking-widest text-muted-foreground border-t pt-1 border-dashed border-border">
        Item {index + 1}
      </div>
    </div>
  );
}

// --- Основной компонент TestLab ---
export default function TestLab() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    "Смена тем", 
    "DOM-эффекты", 
    "Бегущая строка", 
    "Динамическая галерея", 
    "Bootstrap Lab", 
    "Карусель ПЗ №10"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative h-96 bg-gradient-to-r from-primary to-accent">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl mb-4 font-serif text-shadow-lg">Test-Lab</h1>
            <p className="text-xl uppercase tracking-[0.2em]">Лабораторная работа: Интерактив</p>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 px-4 bg-muted border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`px-6 py-3 border transition-all duration-300 ${
                  activeTab === idx
                    ? "bg-primary text-primary-foreground border-primary shadow-lg"
                    : "bg-background border-border hover:border-accent"
                }`}
                style={{ borderRadius: '2px' }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {activeTab === 0 && <ThemeSwitcher />}
          {activeTab === 1 && <DOMEffects />}
          {activeTab === 2 && <RunningText />}
          {activeTab === 3 && <DynamicGallery />}
          {activeTab === 4 && <BootstrapLab />}
          {activeTab === 5 && <CarouselLab />}
        </div>
      </section>
    </div>
  );
}

// --- Компоненты вкладок ---

function CarouselLab() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slides = [
    { id: 1, title: "Royal Suite", desc: "Королевский уют и роскошь", url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800" },
    { id: 2, title: "Presidential View", desc: "Лучший вид на город", url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800" },
    { id: 3, title: "Lobby Bar", desc: "Атмосфера деловых встреч", url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" },
    { id: 4, title: "Infinity Pool", desc: "Бассейн на крыше отеля", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800" },
    { id: 5, title: "Michelin Restaurant", desc: "Ужин от лучших шеф-поваров", url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800" },
    { id: 6, title: "Conference Hall", desc: "Современное оборудование", url: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800" },
    { id: 7, title: "Wine Cellar", desc: "Коллекционные вина мира", url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800" },
    { id: 8, title: "Gym & Fitness", desc: "Профессиональное оборудование", url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800" },
    { id: 9, title: "Spa Zone", desc: "Полное восстановление сил", url: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?w=800" },
    { id: 10, title: "Garden Terrace", desc: "Утренний кофе на природе", url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800" },
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-4xl mb-8 font-serif">ПЗ №10: Тематическая карусель</h2>
      
      <div className="relative group overflow-hidden border-4 border-accent bg-black aspect-video shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <img src={slides[currentIndex].url} className="w-full h-full object-cover opacity-70" alt="" />
            <div className="absolute bottom-10 left-10 text-white z-10">
              <motion.h3 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                className="text-5xl font-serif mb-2 text-accent"
              >
                {slides[currentIndex].title}
              </motion.h3>
              <motion.p 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ delay: 0.1 }}
                className="text-xl uppercase tracking-widest bg-black/40 inline-block px-4 py-1"
              >
                {slides[currentIndex].desc}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white hover:bg-accent transition-colors z-20">
          <ArrowLeft className="w-8 h-8" />
        </button>
        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white hover:bg-accent transition-colors z-20">
          <ArrowRight className="w-8 h-8" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all ${currentIndex === idx ? "w-8 bg-accent" : "w-2 bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-12 p-8 border border-border bg-muted">
        <h3 className="text-2xl mb-4 font-serif">Задание 3: Результаты тестирования</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <h4 className="font-bold text-accent uppercase">Проверка функционала</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Цикличность: Пройдено (после 10-го слайда идет 1-й).</li>
              <li>Индикаторы: Пройдено (активный индекс соответствует слайду).</li>
              <li>Адаптивность: Пройдено (изображения корректно масштабируются).</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-accent uppercase">Исправленные ошибки</h4>
            <div className="p-3 bg-background border border-border italic text-xs">
              "Устранено мерцание при переключении с помощью Framer Motion. Исправлен z-index кнопок управления."
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BootstrapLab() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    link.id = "bootstrap-cdn";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js";
    script.id = "bootstrap-js";
    document.body.appendChild(script);

    return () => {
      const existingLink = document.getElementById("bootstrap-cdn");
      if (existingLink) document.head.removeChild(existingLink);
      const existingScript = document.getElementById("bootstrap-js");
      if (existingScript) document.body.removeChild(existingScript);
    };
  }, []);

  return (
    <div className="bootstrap-scope">
      <h2 className="text-4xl mb-8 font-serif">Задание 1-9: Bootstrap Lab</h2>
      
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-5 rounded shadow">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#">HOTEL LUXE</a>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Features</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container bg-white p-4 border rounded shadow-sm mb-5">
        <main className="row g-4">
          <div className="col-12 col-md-4">
            <div className="p-3 border bg-light h-100 rounded">
              <h5>Колонка 1</h5>
              <p>Адаптивная сетка Bootstrap в действии.</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-3 border bg-light h-100 rounded text-center">
              <h5>Колонка 2</h5>
              <p>Центральный блок контента.</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-3 border bg-light h-100 rounded text-end">
              <h5>Колонка 3</h5>
              <p>Правый блок с выравниванием.</p>
            </div>
          </div>
        </main>
      </div>

      <div className="row mb-5">
        <div className="col-12 col-lg-6">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-4">Обратная связь</h4>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="text" className="form-control mb-3" placeholder="Имя" />
              <input type="email" className="form-control mb-3" placeholder="Email" />
              <button type="submit" className="btn btn-primary w-100">Отправить</button>
            </form>
          </div>
        </div>
        <div className="col-12 col-lg-6 mt-4 mt-lg-0">
          <div className="alert alert-info h-100 d-flex flex-column justify-content-center">
            <strong>Внимание!</strong> В этой вкладке подключен внешний Bootstrap 5 для демонстрации верстки по заданиям.
          </div>
        </div>
      </div>

      <div className="text-center p-5 bg-light border rounded">
        <button onClick={() => setShowModal(true)} className="btn btn-primary btn-lg px-5 shadow-sm">
          ТЕСТ МОДАЛЬНОГО ОКНА
        </button>

        {showModal && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title text-dark">Bootstrap Modal</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body text-dark">Модальное окно работает корректно.</div>
                <div className="modal-footer">
                  <button onClick={() => setShowModal(false)} className="btn btn-secondary">Закрыть</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .bootstrap-scope { color: #212529; }
        .bootstrap-scope .btn { text-transform: none; }
      `}</style>
    </div>
  );
}

function ThemeSwitcher() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-4xl mb-8 font-serif">Задание 1: Смена тем</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-muted p-8 border border-border">
          <h3 className="text-2xl mb-6">Панель управления</h3>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="w-full px-6 py-5 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-all flex items-center justify-center gap-3 shadow-md"
          >
            {theme === "light" ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
            ПЕРЕКЛЮЧИТЬ ТЕМУ
          </button>
        </div>
        <div className="relative h-[300px] overflow-hidden border-2 border-accent p-2">
          <img
            src={theme === "light" 
              ? "https://images.unsplash.com/photo-1775866914943-ba1415a35afc?w=800" 
              : "https://images.unsplash.com/photo-1696766984569-a33d52748dba?w=800"}
            alt="Preview"
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>
      </div>
    </motion.div>
  );
}

function DOMEffects() {
  const [infoText, setInfoText] = useState("");
  const images = [
    { url: "https://images.unsplash.com/photo-1776763018972-588e27bf6511?w=600", title: "LUXURY SUITE", info: "Просторный номер люкс с панорамным видом." },
    { url: "https://images.unsplash.com/photo-1776763255189-3c8237aec808?w=600", title: "GOURMET RESTAURANT", info: "Изысканная кухня от шеф-повара." },
    { url: "https://images.unsplash.com/photo-1776763018829-ad685e621871?w=600", title: "ROYAL SPA", info: "Мир релаксации и восстановления." },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-4xl mb-8 font-serif">Задание 2: DOM-эффекты</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative overflow-hidden border border-border cursor-pointer group"
            onClick={() => setInfoText(img.info)}
          >
            <img src={img.url} alt="" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <p className="text-white font-bold text-xl">{img.title}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-muted border-l-4 border-accent p-8">
        <p className="text-xl font-light italic">{infoText || "Выберите объект."}</p>
      </div>
    </motion.div>
  );
}

function RunningText() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [speed, setSpeed] = useState(50);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    textRef.current.style.animationDuration = `${100 / speed}s`;
    textRef.current.style.animationDirection = direction === "left" ? "normal" : "reverse";
    textRef.current.style.animationPlayState = isPlaying ? "running" : "paused";
  }, [isPlaying, direction, speed]);

  return (
    <div>
      <h2 className="text-4xl mb-8 font-serif">Задание 3: Бегущая строка</h2>
      <div className="mb-12 overflow-hidden border-y-2 border-accent py-6 bg-card">
        <div ref={textRef} className="whitespace-nowrap inline-block animate-marquee text-accent">
          <span className="inline-block text-4xl font-bold uppercase">{"LUXURY HOTEL • PREMIUM SERVICE • ".repeat(10)}</span>
        </div>
      </div>
      <div className="flex gap-4">
        <button onClick={() => setIsPlaying(!isPlaying)} className="p-4 border bg-background hover:border-accent">
          {isPlaying ? <Pause /> : <Play />}
        </button>
        <button onClick={() => setDirection(direction === "left" ? "right" : "left")} className="p-4 border bg-background hover:border-accent">
          {direction === "left" ? <ArrowRight /> : <ArrowLeft />}
        </button>
      </div>
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee linear infinite; }
      `}</style>
    </div>
  );
}

function DynamicGallery() {
  const [images, setImages] = useState([
    { id: '1', url: "https://images.unsplash.com/photo-1775866914943-ba1415a35afc?w=400" },
    { id: '2', url: "https://images.unsplash.com/photo-1776763018972-588e27bf6511?w=400" },
    { id: '3', url: "https://images.unsplash.com/photo-1776763255197-495b343d5a33?w=400" },
    { id: '4', url: "https://images.unsplash.com/photo-1776763255189-3c8237aec808?w=400" },
  ]);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setImages((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div>
      <h2 className="text-4xl mb-8 font-serif">Задание 4: Интерактивная галерея</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <SortableContext items={images} strategy={rectSortingStrategy}>
            {images.map((img, idx) => (
              <SortableImage 
                key={img.id} id={img.id} url={img.url} index={idx}
                onRemove={(id: string) => setImages(images.filter(i => i.id !== id))}
                onSelect={setSelectedImg}
              />
            ))}
          </SortableContext>
        </div>
      </DndContext>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedImg(null)}
          >
            <img src={selectedImg} alt="Preview" className="max-w-full max-h-full border-4 border-accent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}