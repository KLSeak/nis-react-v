import Footer from "../components/Footer";

const sections = [
  {
    title: "Secondary & High School Programs",
    programs: [
      {
        title: "English Program",
        img: "/images/english.jpeg",
        desc: "English programs provide structured learning to improve reading, writing, listening, and speaking skills for general, academic, or professional purposes.",
      },
      {
        title: "Chinese Program",
        img: "/images/chinese.jpeg",
        desc: "Chinese language programs offer structured Mandarin learning, ranging from beginner to advanced levels, focusing on reading, writing, listening, and speaking.",
      },
      {
        title: "Khmer Program",
        img: "/images/khmer.JPG",
        desc: "Khmer, the official language of Cambodia spoken by roughly 16 million people, is an Austroasiatic language known for its extensive alphabet, featuring 74 letters.",
      },
    ],
  },
  {
    title: "Special Programs",
    programs: [
      {
        title: "STEM Program",
        img: "/images/stem.jpeg",
        desc: "Focus on science, technology, engineering, and mathematics.",
      },
      {
        title: "Computer Class",
        img: "/images/cs.jpeg",
        desc: "Computer subject we provide Web design (HTML/CSS), Programming language (C++), Designing (Figma) and Microsoft Office.",
      },
      {
        title: "Music Club",
        img: "/images/music.jpeg",
        desc: "School music clubs provide crucial outlets for creativity, social connection, and skill development, ranging from choir and orchestra to rock bands and music technology.",
      },
    ],
  },
  {
    title: "Extracurricular Activities",
    programs: [
      {
        title: "Sports",
        img: "/images/sport.jpeg",
        desc: "Taekwondo, Football, basketball, and more to promote teamwork and fitness.",
      },
      {
        title: "Clubs",
        img: "/images/debate.jpg",
        desc: "Join coding, debate, or cultural clubs based on interests.",
      },
      {
        title: "Community Service",
        img: "/images/community.jpeg",
        desc: "Helping students become responsible and active citizens.",
      },
    ],
  },
];

export default function Program() {
  return (
    <div>
      {/* Hero */}
      <section className="text-center py-[60px] px-5 bg-[#1e3a5f] text-white">
        <h1 className="text-3xl font-bold mb-3">Our Programs</h1>
        <p className="text-[#94a3b8]">
          We offer a wide range of academic and extracurricular programs to support every student.
        </p>
      </section>

      {/* Programs */}
      <section className="py-14 px-8 max-w-[1100px] mx-auto">
        {sections.map(({ title, programs }) => (
          <div key={title}>
            <h2 className="mt-10 text-center text-2xl font-bold text-[#1e3a5f]">{title}</h2>
            <div className="flex gap-5 justify-center mt-5 flex-wrap max-[768px]:flex-col max-[768px]:items-center">
              {programs.map(({ title: pTitle, img, desc }) => (
                <div
                  key={pTitle}
                  className="w-[320px] border border-gray-200 rounded-[10px] p-5 transition-all duration-300 bg-white
                    hover:-translate-y-1 hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)]
                    max-[768px]:w-full max-[768px]:max-w-[400px]"
                >
                  <h3 className="pb-3 text-center font-semibold text-[#1e3a5f]">{pTitle}</h3>
                  <img
                    src={img}
                    alt={pTitle}
                    className="w-full h-[200px] object-cover rounded-[10px] mb-4"
                  />
                  <p className="text-gray-600 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
