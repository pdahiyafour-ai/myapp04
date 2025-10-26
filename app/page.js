export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800">
      <h1 className="text-5xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-center max-w-lg">
        Hi, I’m [Your Name]. This is my personal website built with Next.js and Tailwind CSS.
      </p>

      <div className="flex gap-6 mt-8">
        <a href="/about" className="text-blue-600 hover:underline">About</a>
        <a href="/contact" className="text-blue-600 hover:underline">Contact</a>
      </div>
    </main>
  );
}
