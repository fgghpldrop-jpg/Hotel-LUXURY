import { Award, Heart, Users2, TrendingUp } from "lucide-react";

const timeline = [
  { year: "2010", event: "Открытие отеля LUXURY" },
  { year: "2015", event: "Получение статуса 5-звездочного отеля" },
  { year: "2018", event: "Открытие премиального спа-центра" },
  { year: "2022", event: "Награда 'Лучший отель года'" },
  { year: "2026", event: "Полная реновация и модернизация" },
];

const values = [
  {
    icon: Heart,
    title: "Забота о гостях",
    description: "Каждый гость для нас уникален, и мы создаем персонализированный опыт для каждого",
  },
  {
    icon: Award,
    title: "Превосходство",
    description: "Мы стремимся к совершенству во всем — от сервиса до мельчайших деталей интерьера",
  },
  {
    icon: TrendingUp,
    title: "Инновации",
    description: "Мы постоянно развиваемся, внедряя новейшие технологии и подходы к гостеприимству",
  },
  {
    icon: Users2,
    title: "Команда",
    description: "Наша команда профессионалов — это сердце отеля, преданное своему делу",
  },
];

const team = [
  {
    name: "Александр Соколов",
    position: "Управляющий директор",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    bio: "Более 20 лет опыта в индустрии гостеприимства",
  },
  {
    name: "Мария Петрова",
    position: "Шеф-повар",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    bio: "Обладатель звезды Мишлен, специалист европейской кухни",
  },
];

const awards = [
  "World Luxury Hotel Awards 2025",
  "Лучший отель года по версии Forbes 2024",
  "Tripadvisor Travelers' Choice 2023-2026",
  "Green Key Eco-Rating Gold 2025",
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-96">
        <img
          src="https://images.unsplash.com/photo-1723465313715-586dd9689b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc4NDA4MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="About"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-6xl text-white">Об отеле</h1>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl text-center mb-12">История создания</h2>
          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <div className="text-3xl text-accent">{item.year}</div>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-accent mt-3" style={{ borderRadius: '2px' }}></div>
                <div className="flex-1 pt-2">
                  <p className="text-lg">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-center mb-6">Миссия и ценности</h2>
          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            Наша миссия — создавать незабываемые впечатления, сочетая роскошь, комфорт и безупречный сервис,
            делая каждое пребывание в нашем отеле особенным и значимым.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="bg-background border border-border p-6 text-center">
                  <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key People */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Ключевые лица</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {team.map((member, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-48 h-48 mb-6 overflow-hidden border-2 border-accent">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl mb-2">{member.name}</h3>
                <p className="text-accent mb-3">{member.position}</p>
                <p className="text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-12">Награды и достижения</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((award, idx) => (
              <div key={idx} className="bg-background border border-accent p-6 flex items-center gap-4">
                <Award className="w-8 h-8 text-accent flex-shrink-0" />
                <p className="text-left">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
