export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
      {/* Image */}
      <img
        src="/about.jpg" // 👉 apni image
        alt="About Jamshaid"
        className="rounded-xl shadow-lg object-cover"
      />

      {/* Text */}
      <div>
        <h1 className="text-4xl font-bold text-indigo-600 mb-6">About Me</h1>
        <p className="text-gray-700 leading-relaxed">
          I am a full-stack developer with expertise in Next.js, React, and
          Tailwind CSS. I enjoy creating elegant solutions for complex problems,
          ensuring performance and design come together seamlessly.
        </p>
      </div>
    </section>
  );
}
