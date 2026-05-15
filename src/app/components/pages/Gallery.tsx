import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Импорт для анимаций
import { X, ChevronLeft, ChevronRight } from "lucide-react"; // Иконки для модального окна

const categories = ["Все", "Номера", "Ресторан", "Спа", "Общественные зоны"];

const images = [
  { url: "https://images.unsplash.com/photo-1775866914943-ba1415a35afc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Общественные зоны" },
  { url: "https://images.unsplash.com/photo-1776763018972-588e27bf6511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Номера" },
  { url: "https://images.unsplash.com/photo-1776763255197-495b343d5a33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Номера" },
  { url: "https://images.unsplash.com/photo-1776763255189-3c8237aec808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Ресторан" },
  { url: "https://images.unsplash.com/photo-1776763018829-ad685e621871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Спа" },
  { url: "https://images.unsplash.com/photo-1758714919725-d2740fc99f14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Общественные зоны" },
  { url: "https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Номера" },
  { url: "https://images.unsplash.com/photo-1513772457252-c0417654a2a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Ресторан" },
  { url: "https://images.unsplash.com/photo-1769011496342-2bd1ad232d8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Спа" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [selectedImage, setSelectedImage] = useState<number | null>(null); // Индекс выбранного фото

  const filteredImages = activeCategory === "Все"
    ? images
    : images.filter((img) => img.category === activeCategory);

  const openImage = (index: number) => setSelectedImage(index);
  const closeImage = () => setSelectedImage(null);

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImage((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImage((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-96">
        <img
          src="https://images.unsplash.com/photo-1723465313715-586dd9689b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
          alt="Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-6xl text-white">Галерея</h1>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 border transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border hover:border-accent"
                }`}
                style={{ borderRadius: '2px' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((img, idx) => (
              <motion.div
                key={img.url}
                layout // Плавная перегруппировка при фильтрации
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                // Эффект Draggable (перетаскивание миниатюры)
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.1}
                whileDrag={{ scale: 1.05, zIndex: 1 }}
                onClick={() => openImage(idx)}
                className="aspect-[4/3] overflow-hidden border border-border group cursor-pointer bg-muted"
              >
                <img
                  src={img.url}
                  alt={img.category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 pointer-events-none"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Overlay (Lightbox) */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          >
            {/* Кнопка закрытия */}
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={closeImage}
            >
              <X size={40} strokeWidth={1} />
            </button>

            {/* Навигация */}
            <button className="absolute left-6 text-white/50 hover:text-white p-2" onClick={showPrev}>
              <ChevronLeft size={48} strokeWidth={1} />
            </button>
            <button className="absolute right-6 text-white/50 hover:text-white p-2" onClick={showNext}>
              <ChevronRight size={48} strokeWidth={1} />
            </button>

            {/* Увеличенное изображение с эффектом Fade In/Out */}
            <motion.img
              key={filteredImages[selectedImage].url}
              src={filteredImages[selectedImage].url}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-full max-h-full object-contain shadow-2xl pointer-events-none"
            />
            
            {/* Индикатор категории */}
            <div className="absolute bottom-10 text-white/60 uppercase tracking-[0.3em] text-xs">
              {filteredImages[selectedImage].category}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}