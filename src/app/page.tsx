import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-screen max-w-6xl mx-auto px-6 gap-10">
      {/* Profile Image */}
      <img
        src="/me.jpg" // 👉 apni image public folder me rakho
        alt="Jamshaid Ameer"
        className="w-48 h-48 rounded-full shadow-lg object-cover border-4 border-indigo-600"
      />

      {/* Content */}
      <div className="text-center md:text-left">
        <h1 className="text-5xl font-extrabold text-gray-900">
          Hi, I’m <span className="text-indigo-600">Jamshaid</span>
        </h1>
        <p className="text-gray-600 mt-4 max-w-lg">
          A passionate Web Developer specialized in building modern, scalable
          and responsive web applications using Next.js and Tailwind CSS.
        </p>
        <div className="mt-6 flex justify-center md:justify-start gap-4">
          <Link
            href="/about"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
          >
            About Me
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
