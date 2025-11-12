import React, { useState } from "react";
import {
  Briefcase,
  Code,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Link as LinkIcon,
  Download,
  ChevronRight,
  Github,
  Linkedin,
  BookOpen,
} from "lucide-react";

// --- CV Data ---
const cvData = {
  name: "Gael Ricardo Martinez Lopez",
  title: "Desarrollador FullStack Jr.",
  summary:
    "Desarrollador FullStack motivado por la Arquitectura de Backend y el desarrollo de código limpio, con una sólida base en PHP (Laravel 12) y exposición a Spring Boot. Mi adaptabilidad y pasión por la tecnología me han permitido dominar prácticas modernas como la contenerización con Docker y el diseño de APIs RESTful escalables. Busco un rol desafiante que potencie mi crecimiento profesional y me permita aplicar mi compromiso con la búsqueda de soluciones eficientes.",
  contact: [
    { icon: MapPin, text: "Durango, México" },
    {
      icon: Linkedin,
      text: "linkedin.com/in/ricardo-martinez-082390260",
      href: "https://linkedin.com/in/ricardo-martinez-082390260",
    },
    { icon: Phone, text: "+52 618 300 99 45" },
    { icon: Mail, text: "ricardomtzlp05@gmail.com" },
  ],
  links: [
    {
      name: "Perfil de GitHub",
      href: "https://github.com/Ricard05",
      icon: Github,
    }, // Fictional link
    {
      name: "Demo de un Proyecto (Video)",
      href: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1",
      icon: BookOpen,
    }, // Example video link
    {
      name: "Documentación de API RESTful (Postman/OpenAPI)",
      href: "https://www.ejemplo-openapi.com",
      icon: Code,
    }, // Fictional link
  ],
  experience: [
    {
      company: "Efficenta",
      role: "Desarrollador FullStack Jr",
      date: "Marzo 2025 - En curso",
      location: "CDMX, México",
      description: [
        "Desarrollo de sistemas backend utilizando Laravel 12 y PHP 8, aplicando principios de diseño limpio.",
        "Migración de servidores a bases de datos relacionales (MySQL) y sistemas construidos en PHP.",
        "Implementación de contenerización con Dockerfiles para aislamiento de proyectos.",
      ],
    },
    {
      company: "Black Hole Information Technologies",
      role: "Desarrollador FullStack Jr",
      date: "Mayo 2024 - Agosto 2024",
      location: "Durango, México",
      description: [
        "Desarrollé una aplicación de gestión de citas médicas utilizando Flutter y arquitectura RESTful (Supabase).",
        "Configuré el entorno de desarrollo y despliegue usando Docker.",
        "Documenté y validé endpoints con Postman y OpenAPI.",
      ],
    },
  ],
  education: [
    {
      institution: "UNIVERSIDAD TECNOLÓGICA DE DURANGO",
      degree: "Ingeniería en Desarrollo y Gestión de Software",
      status: "En curso",
      date: "Durango, México",
    },
    {
      institution: "UNIVERSIDAD TECNOLÓGICA DE DURANGO",
      degree: "TSU en Desarrollo de Software Multiplataforma",
      status: "Octubre 2024",
      date: "Durango, México",
    },
  ],
  skills: [
    { category: "Lenguajes", items: ["Java 11", "PHP 8"] },
    { category: "Frameworks/Librerías", items: ["Laravel 12", "Spring Boot"] },
    { category: "Bases de Datos", items: ["PostgreSQL", "MySQL", "MongoDB"] },
    { category: "Cloud e Infraestructura", items: ["Docker", "Supabase"] },
    {
      category: "Herramientas",
      items: ["OpenAPI", "Postman", "Git", "Github", "VsCode"],
    },
  ],
};

// --- Newspaper Section Card Component ---
const NewspaperSectionCard = ({ icon: Icon, title, children }) => (
  <div className="bg-old-paper-texture p-6 rounded-none border border-black shadow-none font-serif text-black mb-6">
    <div className="flex items-center mb-4 border-b border-black pb-2">
      <Icon className="w-6 h-6 text-black mr-3" />
      <h2 className="text-2xl font-bold tracking-wider uppercase">{title}</h2>
    </div>
    {children}
  </div>
);

// --- Main Component ---
const App = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // Example URLs for developer profile images (placeholders)
  const imageUrls = [
    "https://placehold.co/120x120/000000/ffffff?text=FOTO", // Placeholder for profile photo
    "https://placehold.co/400x200/000000/ffffff?text=BACKEND", // Image for skills/technology section
    "https://placehold.co/400x200/000000/ffffff?text=TECNOLOGIA", // Image for experience/projects section
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <>
            <NewspaperSectionCard icon={Briefcase} title="Resumen Profesional">
              <p className="text-black mb-6 leading-relaxed">
                {cvData.summary}
              </p>
              <h3 className="text-xl font-bold text-black mb-3 flex items-center border-t border-black pt-3 mt-4">
                <MapPin className="w-5 h-5 mr-2 text-black" />
                Contacto Rápido
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-black">
                {cvData.contact.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <item.icon className="w-4 h-4 text-black mr-2" />
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        {item.text.replace("linkedin.com/in/", "LinkedIn")}
                      </a>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </NewspaperSectionCard>

            <NewspaperSectionCard icon={LinkIcon} title="Enlaces de Interés">
              <div className="space-y-2">
                {cvData.links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-3 border border-black hover:bg-gray-100 rounded-none transition text-black font-semibold"
                  >
                    <link.icon className="w-5 h-5 mr-3" />
                    {link.name}
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </a>
                ))}
              </div>
            </NewspaperSectionCard>

            <NewspaperSectionCard icon={BookOpen} title="Reportaje Multimedia">
              <h3 className="text-lg font-bold mb-2 uppercase">
                Demo de API RESTful
              </h3>
              <div className="w-full aspect-video bg-gray-200 border border-black overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/s7wmiS2mSXY"
                  title="Demo de API RESTful con Postman"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <p className="text-sm text-gray-700 mt-2 italic">
                *Demo práctica de cómo consumir y probar APIs RESTful con Postman.
              </p>
            </NewspaperSectionCard>
          </>
        );

      case "experience":
        return (
          <>
            <NewspaperSectionCard
              icon={Briefcase}
              title="Últimas Noticias: Experiencia Profesional"
            >
              {cvData.experience.map((exp, index) => (
                <div
                  key={index}
                  className="mb-6 pb-4 border-b border-gray-300 last:border-b-0"
                >
                  <h3 className="text-xl font-bold text-black uppercase">
                    {exp.role}
                  </h3>
                  <p className="text-lg font-medium text-gray-900">
                    {exp.company}
                  </p>
                  <p className="text-sm text-gray-700 mb-2">
                    {exp.date} | {exp.location}
                  </p>
                  <ul className="list-disc list-inside text-black space-y-1 ml-4">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="mt-6 text-center border border-black p-2">
                <h3 className="text-lg font-bold mb-2 uppercase">
                  ¿Qué es el Backend?
                </h3>
                <div className="w-full aspect-video bg-gray-200 border border-black overflow-hidden mb-4">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/4r6WdaY3SOA"
                    title="¿Qué es el Backend?"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <p className="text-xs text-gray-700 mt-2 italic">
                  Reportaje especial: Fundamentos de la Arquitectura Backend.
                </p>
              </div>
            </NewspaperSectionCard>
          </>
        );

      case "skills":
        return (
          <>
            <NewspaperSectionCard
              icon={Code}
              title="Sección de Tecnología y Estudios"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-black border-b border-black pb-1 uppercase">
                    Habilidades Técnicas
                  </h3>
                  {cvData.skills.map((skill, index) => (
                    <div key={index}>
                      <p className="font-bold text-black">{skill.category}:</p>
                      <p className="text-black text-sm">
                        {skill.items.join(" | ")}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-black border-b border-black pb-1 uppercase">
                    Educación
                  </h3>
                  {cvData.education.map((edu, index) => (
                    <div
                      key={index}
                      className="pb-3 border-b border-gray-300 last:border-b-0"
                    >
                      <p className="font-bold text-black">{edu.degree}</p>
                      <p className="text-black text-sm">{edu.institution}</p>
                      <p className="text-xs text-gray-700">
                        {edu.status} | {edu.date}
                      </p>
                    </div>
                  ))}
                  <div className="mt-6 border border-black p-2">
                    <h3 className="text-lg font-bold mb-2 uppercase">
                      Docker con API REST
                    </h3>
                    <div className="w-full aspect-video bg-gray-200 border border-black overflow-hidden mb-4">
                      <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/CV_Uf3Dq-EU"
                        title="Docker con API REST"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      ></iframe>
                    </div>
                    <p className="text-xs text-gray-700 mt-2 italic">
                      Editorial: Contenerización de APIs con Docker.
                    </p>
                  </div>
                </div>
              </div>
            </NewspaperSectionCard>
          </>
        );
    }
  };

  const navItems = [
    { id: "profile", name: "Primera Plana", icon: Briefcase },
    { id: "experience", name: "Reportajes", icon: GraduationCap },
    { id: "skills", name: "Editorial", icon: Code },
  ];

  return (
    <div className="min-h-screen bg-old-paper-texture font-typewriter p-4 sm:p-8 text-black">
      <div className="max-w-4xl mx-auto border-4 border-black p-4 bg-old-paper-texture">
        {/* Newspaper Header */}
        <header className="text-center mb-6 pb-4 border-b-4 border-black">
          <p className="text-xs italic text-gray-700 mb-1">
            EDICIÓN ESPECIAL: TALENTO EN DESARROLLO
          </p>
          <h1 className="text-6xl font-extrabold tracking-tight leading-none font-serif text-black uppercase">
            <span className="block text-4xl mb-2">EL DIARIO DE</span>
            GAEL RICARDO
          </h1>
          <p className="text-xl mt-2 font-bold font-serif text-black">
            "El Desarrollador FullStack que Resuelve el Enigma"
          </p>
          <p className="text-sm mt-1 text-gray-800">
            Durango, México -{" "}
            {new Date().toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <button
            onClick={() =>
              alert("¡Periódico impreso en camino! (Simulando descarga de CV.)")
            }
            className="mt-4 flex items-center mx-auto px-5 py-2 border-2 border-black bg-old-paper-texture text-black hover:bg-gray-200 rounded-none font-bold transition duration-200 uppercase text-sm"
          >
            <Download className="w-4 h-4 mr-2" />
            Descargar Artículo Completo
          </button>
        </header>

        {/* Navigation and Content */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Side Navigation Bar (or top on mobile) */}
          <nav className="lg:w-1/4">
            <div className="bg-old-paper-texture border-2 border-black p-4 lg:sticky lg:top-8">
              <h3 className="text-lg font-bold text-black mb-3 border-b-2 border-black pb-2 uppercase tracking-wide">
                Secciones
              </h3>
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full text-left flex items-center p-3 border border-black rounded-none transition duration-200 ${
                      activeTab === item.id
                        ? "bg-gray-200 text-black font-bold" // Selected style: light gray background, black text
                        : "text-black hover:bg-gray-100" // Unselected style: hover light gray
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Dynamic Content */}
          <main className="lg:w-3/4 space-y-6">{renderContent()}</main>
        </div>
        <footer className="text-center mt-8 pt-4 border-t-4 border-black text-gray-800 text-sm italic">
          <p>
            Todos los derechos reservados © {new Date().getFullYear()} El Diario
            de Gael Ricardo
          </p>
          <p>Para más información, contacte al editor en jefe.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
