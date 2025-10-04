export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Rodolfo Rodriguez",
    "alternateName": "RodCode",
    "jobTitle": "Programador Web FullStack",
    "description": "Desarrollador FullStack especializado en React, Next.js, Three.js, Node.js, Python y despliegues en AWS y Google Cloud.",
    "url": "https://tudominio.com",
    "sameAs": [
      "https://github.com/rodcode",
      "https://www.linkedin.com/in/rodcode"
    ],
    "knowsAbout": [
      "React",
      "Next.js",
      "Three.js",
      "Node.js",
      "NestJS",
      "Python",
      "FastAPI",
      "AWS",
      "Google Cloud",
      "MongoDB",
      "Postgres",
      "Supabase"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}