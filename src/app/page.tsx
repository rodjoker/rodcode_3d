import ClientThreeHero from './components/ClientThreeHero';
import ResumeScreen from './components/ResumeScreen';

const services = [
  {
    title: "Desarrollo de Producto Web FullStack",
    description: "UI optimizada, APIs robustas y despliegue en cloud."
  },
  {
    title: "Experiencias 3D Interactivas",
    description: "Visualizaciones de producto y landing con Three.js para aumentar el engagement."
  },
  {
    title: "Migración y Escalado en Cloud",
    description: "Arquitecturas en AWS y Google Cloud, CI/CD y optimización de costos."
  },
  {
    title: "Integraciones y Automatizaciones",
    description: "Integración con Salesforce, Amazon Connect y APIs externas."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="container mx-auto px-6 py-10">
        <nav className="flex justify-between items-center mb-16">
          <h2 className="text-2xl font-bold">RodCode</h2>
          <div className="space-x-8">
            <a href="#about" className="hover:text-blue-400 transition-colors">Sobre mí</a>
            <a href="#services" className="hover:text-blue-400 transition-colors">Servicios</a>
            <a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contacto</a>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-4">
              RodCode — Rodolfo Rodriguez
            </h1>
            <p className="text-2xl text-gray-300 mb-6">
              Programador Web FullStack creando interfaces modernas y experiencias 3D interactivas para la web
            </p>
            <div className="space-x-4">
              <a href="#portfolio" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Ver proyectos
              </a>
              <a href="#contact" className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-black transition-colors">
                Hablar conmigo
              </a>
            </div>
            <p className="mt-8 text-gray-400">
              React · Next.js · Three.js · TypeScript · Node.js · AWS
            </p>
          </div>
          <div className="h-[60vh] w-full">
            <ClientThreeHero />
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">Sobre RodCode</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 mb-6">
                Me especializo en soluciones web FullStack con foco en rendimiento, accesibilidad y experiencia de usuario. 
                Trabajo tanto como desarrollador freelance como en equipos fullstack.
              </p>
              <p className="text-gray-300">
                En frontend uso React, Next.js, Tailwind CSS y TypeScript. En backend desarrollo APIs con Node.js, Express, 
                NestJS, Python y FastAPI. He desplegado sistemas en AWS, Amazon Connect, Salesforce y Google Cloud y 
                gestionado bases de datos con MongoDB, PostgreSQL y Supabase.
              </p>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Frontend</h3>
                <p className="text-gray-400">React, Next.js, Tailwind CSS, TypeScript, JavaScript</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Backend</h3>
                <p className="text-gray-400">Node.js, Express, NestJS, Python, FastAPI</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Cloud</h3>
                <p className="text-gray-400">AWS, Google Cloud, Amazon Connect, Salesforce</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Bases de datos</h3>
                <p className="text-gray-400">MongoDB, PostgreSQL, Supabase</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">3D</h3>
                <p className="text-gray-400">Three.js, @react-three/fiber, @react-three/drei</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Screen Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Mi Experiencia</h2>
          <ResumeScreen />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">Servicios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-6 bg-gray-900 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Solicitar presupuesto
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">Trabajemos juntos</h2>
          <p className="text-xl text-gray-300 mb-12">
            ¿Tienes una idea o un producto que necesita una experiencia web memorable? Puedo ayudarte desde la idea hasta el despliegue.
          </p>
          <form className="max-w-2xl mx-auto space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              ></textarea>
            </div>
            <div>
              <label htmlFor="budget" className="block text-sm font-medium mb-2">Presupuesto estimado</label>
              <select
                id="budget"
                name="budget"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar rango</option>
                <option value="1000-3000">1.000€ - 3.000€</option>
                <option value="3000-5000">3.000€ - 5.000€</option>
                <option value="5000-10000">5.000€ - 10.000€</option>
                <option value="10000+">Más de 10.000€</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Enviar mensaje
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">RodCode</h2>
              <p className="text-gray-400">Desarrollo web FullStack</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
              <ul className="space-y-2">
                <li><a href="#portfolio" className="text-gray-400 hover:text-white">Portafolio</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-white">Servicios</a></li>
                <li><a href="#blog" className="text-gray-400 hover:text-white">Blog</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Social</h3>
              <ul className="space-y-2">
                <li><a href="https://github.com/rodcode" className="text-gray-400 hover:text-white">GitHub</a></li>
                <li><a href="https://linkedin.com/in/rodcode" className="text-gray-400 hover:text-white">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800">
            <p className="text-center text-gray-400">
              © 2025 Rodolfo Rodriguez — RodCode. Desarrollo web FullStack.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
