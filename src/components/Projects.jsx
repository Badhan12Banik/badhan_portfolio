const projects = [
  {
    title: "Optical Character Recognition (OCR) ",
    tech: "Python . Tesseract OCR . NumPy . OpenCV",
    desc: "Utilized Tesseract OCR and Python libraries for handwriting recognition, enhancing text extraction from various image sources."
  },
  {
    title: "Job-Portal Website",
    tech: "HTML . CSS . JavaScript . MongoDB",
    desc: "Implemented advanced search and filtering options enabling users to refine job searches based on job level,function, employment type, location, and education. "
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-[var(--primary)]">Projects</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 justify-center justify-items-center">
          {projects.map(p => (
            <article
              key={p.title}
              className="card hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h3 className="text-lg font-bold text-slate-800">{p.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{p.tech}</p>
              <p className="mt-3 text-slate-700 text-sm">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

