import Footer from "../components/Footer";

const events = [
  [
    {
      title: "Khmer New Year",
      img: "/images/kny.jpeg",
      date: "April 13 - 16",
      desc: "Students celebrate Cambodian culture with traditional games, dances, and food.",
    },
    {
      title: "Christmas Day",
      img: "/images/chrismas.jpeg",
      date: "December 25",
      desc: "A joyful celebration with performances, decorations, and gift sharing.",
    },
    {
      title: "Water Festival",
      img: "/images/water-fes.jpeg",
      date: "Nov 23 - 25",
      desc: "Bon Om Touk, is a spectacular three-day national holiday held in November.",
    },
  ],
  [
    {
      title: "Sport Day",
      img: "/images/itf.jpeg",
      date: "Every Friday",
      desc: "Taekwondo is a traditional Korean martial art and Olympic combat sport recognized for its fast, high, and spinning kicks, often practiced by 70 million people worldwide.",
    },
    {
      title: "Parents Meeting",
      img: "/images/parent-meeting.jpeg",
      date: "February 24",
      desc: "Parent-teacher meetings (PTMs) are essential, typically 10-30 minute, twice-yearly conferences designed to discuss a child's academic progress, behavioral health, and social development.",
    },
    {
      title: "Students Project",
      img: "/images/student-project.jpeg",
      date: "February 24",
      desc: "A student project day is a dedicated, often school-wide event where students showcase creativity, technical skills, or personal interests through presentations, models, and exhibitions.",
    },
  ],
];

export default function Event() {
  return (
    <div>
      {/* Hero */}
      <section className="text-center py-[60px] px-5 bg-[#1e3a5f] text-white">
        <h1 className="text-3xl font-bold mb-3">School Events & Celebrations</h1>
        <p className="text-[#94a3b8]">
          We celebrate culture, learning, and community through exciting events all year round.
        </p>
      </section>

      {/* Events */}
      <section className="py-14 px-8">
        <h2 className="text-2xl font-bold text-center text-[#1e3a5f] my-5">Featured Events</h2>

        {events.map((row, i) => (
          <div key={i} className="flex gap-5 justify-center mb-5 flex-wrap">
            {row.map(({ title, img, date, desc }) => (
              <div
                key={title}
                className="bg-white border border-gray-200 rounded-[10px] p-5 w-[320px] transition-all duration-300
                  hover:-translate-y-1 hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)]
                  max-[768px]:w-full max-[768px]:max-w-[350px]"
              >
                <h3 className="pb-2 text-center font-semibold text-[#1e3a5f]">{title}</h3>
                <img src={img} alt={title} className="w-full rounded-[10px] mb-3" />
                <p className="text-[#1e3a5f] font-semibold text-sm">{date}</p>
                <p className="text-gray-600 text-sm mt-2">{desc}</p>
              </div>
            ))}
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
