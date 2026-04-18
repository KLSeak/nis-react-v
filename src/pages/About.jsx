import Footer from "../components/Footer";

const stats = [
  { value: "1,200+", label: "Student enrolled" },
  { value: "100+", label: "Qualified teachers" },
  { value: "27", label: "Years of excellence" },
  { value: "98%", label: "Graduation rate" },
];

const values = [
  { title: "Excellence", desc: "We hold high standards for academic achievement and personal growth." },
  { title: "Community", desc: "We foster belonging, teamwork, and respect among all members." },
  { title: "Integrity", desc: "Honesty and ethical behavior are at the heart of our school culture." },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-[#1e3a5f] text-white text-center py-16 px-8 max-[480px]:py-10 max-[480px]:px-5">
        <h1 className="text-[36px] font-bold mb-3 max-[768px]:text-[26px] max-[480px]:text-[22px]">
          About Our School
        </h1>
        <p className="text-[#94a3b8] text-[16px] max-w-[500px] mx-auto leading-[1.7] max-[768px]:text-sm">
          A place where curiosity meets opportunity, and every student is
          empowered to reach their full potential.
        </p>
      </div>

      {/* Who We Are */}
      <div className="py-14 px-8 max-w-[900px] mx-auto max-[480px]:py-8 max-[480px]:px-4">
        <p className="text-[28px] font-bold text-[#1e3a5f] mb-2 max-[480px]:text-[22px]">Who we are</p>
        <p className="text-[16px] text-[#64748b] mb-8">
          Our story, mission, and the community we've built over decades.
        </p>
        <div className="space-y-4">
          <p className="text-[20px] text-[#4a5769] max-[768px]:text-[16px]">
            Founded in 1999, NIS has been a cornerstone of quality education in
            the Springfield community. We believe every child deserves a
            nurturing, inclusive, and intellectually stimulating environment.
          </p>
          <p className="text-[20px] text-[#4a5769] max-[768px]:text-[16px]">
            Our dedicated faculty work hand-in-hand with families to ensure
            students not only excel academically but also grow as responsible,
            compassionate individuals ready to take on the world.
          </p>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Stats */}
      <div className="py-14 px-8 max-w-[900px] mx-auto max-[480px]:py-8 max-[480px]:px-4">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">By the numbers</h2>
        <p className="text-[#64748b] mt-1">A snapshot of our growing community</p>

        <div className="flex gap-5 justify-center flex-wrap mt-6 max-[992px]:justify-center">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="w-[190px] p-8 rounded-[10px] bg-[#f0f5ff] text-center transition-all duration-300
                hover:-translate-y-1 hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)]
                max-[768px]:w-full max-[768px]:max-w-[300px]"
            >
              <h2 className="text-[#1e3a5f] text-2xl font-bold">{value}</h2>
              <p className="text-gray-600 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <section className="py-14 px-8 max-w-[900px] mx-auto max-[480px]:py-8 max-[480px]:px-4">
        <h2 className="text-2xl font-bold text-[#1e3a5f]">Our values</h2>
        <p className="text-[#64748b] mt-1">The principle that guide everything we do.</p>

        <div className="flex gap-5 mt-5 max-[992px]:flex-wrap max-[768px]:flex-col">
          {values.map(({ title, desc }) => (
            <div
              key={title}
              className="border border-[#1e3a5f] p-5 rounded-[10px] leading-5 transition-all duration-300 flex-1
                hover:-translate-y-1 hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)]
                max-[992px]:flex-[1_1_45%] max-[768px]:w-full"
            >
              <h3 className="text-[#1e3a5f] font-semibold mb-1">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-[900px] border border-[#1e3a5f] p-8 rounded-[10px] mt-3 leading-5 transition-all duration-300
          hover:-translate-y-1 hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
          <h3 className="text-[#1e3a5f] font-semibold mb-1">Innovation</h3>
          <p className="text-gray-600 text-sm">
            We embrace creative thinking and prepare students for a changing world.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
