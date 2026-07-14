import IndiceLateral from "./components/IndiceLateral";
import Image from "next/image";
const tecnologias = [
  "Python",
  "SQL",
  "Scikit-learn",
  "TensorFlow",
  "Google Cloud",
  "Microsoft Azure",
];

const certificaciones = [
  {
    codigo: "AI-900",
    titulo: "Microsoft Certified: Azure AI Fundamentals",
    emisor: "Microsoft",
    area: "Inteligencia Artificial y Cloud",
    tipo: "Certificación",
    descripcion:
      "Fundamentos de inteligencia artificial, Machine Learning, visión computacional, procesamiento del lenguaje natural e inteligencia artificial generativa mediante los servicios de Microsoft Azure.",
    enlace: "/certificaciones/IA900.png",
  },
  {
    codigo: "AZ-900",
    titulo: "Microsoft Certified: Azure Fundamentals",
    emisor: "Microsoft",
    area: "Cloud Computing",
    tipo: "Certificación",
    descripcion:
      "Conocimientos fundamentales sobre computación en la nube, servicios principales de Azure, seguridad, gobernanza, administración y modelos de costos Cloud.",
    enlace: "/certificaciones/AZ900.png",
  },
  {
    codigo: "AI",
    titulo: "Artificial Intelligence Professional",
    emisor: "CertiProf",
    area: "Inteligencia Artificial",
    tipo: "Certificación",
    descripcion:
      "Formación profesional en conceptos, aplicaciones y fundamentos de inteligencia artificial, incluyendo su uso en la resolución de problemas y la creación de soluciones tecnológicas.",
    enlace: "/certificaciones/artificial-intelligence-professional.pdf",
  },
  {
    codigo: "CYBER",
    titulo: "Cybersecurity Awareness Professional",
    emisor: "CertiProf",
    area: "Concientización en Ciberseguridad",
    tipo: "Certificación",
    descripcion:
      "Conocimientos relacionados con amenazas digitales, protección de información, buenas prácticas de seguridad y prevención de riesgos asociados al uso de tecnologías.",
    enlace: "/certificaciones/cybersecurity-awareness.pdf",
  },
  {
    codigo: "CYBER",
    titulo: "Cybersecurity Foundation Professional Certification",
    emisor: "CertiProf",
    area: "Fundamentos de Ciberseguridad",
    tipo: "Certificación",
    descripcion:
      "Fundamentos de ciberseguridad, identificación de amenazas, protección de activos tecnológicos, gestión básica de riesgos y aplicación de controles de seguridad.",
    enlace: "/certificaciones/cybersecurity-foundations.pdf",
  },
  {
  codigo: "GEN AI",
  titulo: "Generative AI Professional",
  emisor: "CertiProf",
  area: "Inteligencia Artificial Generativa",
  tipo: "Certificación",
  descripcion:
    "Conocimientos sobre inteligencia artificial generativa, modelos de lenguaje, generación de contenido, diseño de instrucciones y aplicación responsable de herramientas de IA.",
  enlace: "/certificaciones/generative-ai-professional.pdf",
},
];

const proyectosDestacados = [
  {
    categoria: "Deep Learning",
    titulo: "Clasificación de personajes de Los Simpson",
    descripcion:
      "Desarrollo y evaluación de una red neuronal convolucional para clasificar imágenes de personajes de Los Simpson. El proyecto incluyó preparación de imágenes, comparación de arquitecturas CNN, ajuste de hiperparámetros y evaluación multiclase.",
    imagen: "/images/proyectos/DL.png",
    alt: "Resultados del modelo CNN para clasificar personajes de Los Simpson",
    resultado:
      "El modelo final fue evaluado sobre un conjunto de prueba independiente, alcanzando resultados superiores a las expectativas iniciales.",
    metricas: [
      {
        valor: "92,63%",
        nombre: "Accuracy en test",
      },
      {
        valor: "0,93",
        nombre: "F1 ponderado",
      },
      {
        valor: "42",
        nombre: "Clases configuradas",
      },
    ],
    tecnologias: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "Scikit-learn",
      "Google Colab",
    ],
    competencias: [
      "Preparación de datasets de imágenes",
      "Diseño y comparación de arquitecturas CNN",
      "Evaluación mediante métricas multiclase",
    ],
    github: "https://github.com/nicolassazojusto-web/clasificacion-simpsons-cnn",
    colab: "https://drive.google.com/file/d/1hsTFqw_S2NEPvpWkATWJ4C-52Lb59VnV/view?usp=drive_link",
  },
  {
    categoria: "Machine Learning",
    titulo: "Segmentación climática mediante K-Means",
    descripcion:
      "Aplicación de aprendizaje no supervisado para agrupar días de Melbourne según su temperatura máxima y humedad registrada a las 15:00 horas. Se evaluaron diferentes valores de K y semillas aleatorias para seleccionar una segmentación estable e interpretable.",
    imagen: "/images/proyectos/Cluster.png",
    alt: "Visualización de clusters climáticos generados con K-Means",
    resultado:
      "El modelo identificó tres perfiles: días fríos y húmedos, días templados con humedad media y días calurosos y secos.",
    metricas: [
      {
        valor: "3",
        nombre: "Perfiles climáticos",
      },
      {
        valor: "0,4496",
        nombre: "Silhouette Score",
      },
      {
        valor: "246",
        nombre: "Días analizados",
      },
    ],
    tecnologias: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "StandardScaler",
      "Google Colab",
    ],
    competencias: [
      "Limpieza y preparación de datos",
      "Evaluación de diferentes cantidades de clusters",
      "Interpretación de patrones climáticos",
    ],
    github: "https://github.com/nicolassazojusto-web/clustering-clima-kmeans",
    colab: "https://drive.google.com/file/d/1AM7dv9RxDWRzclqBXGyDYh20Aur9Jc72/view?usp=drive_link",
  },
];

const habilidadesTecnicas = [
  {
    numero: "01",
    categoria: "Inteligencia Artificial",
    descripcion:
      "Diseño, entrenamiento y evaluación de modelos orientados al análisis de datos, clasificación, predicción y reconocimiento de patrones.",
    habilidades: [
      "Machine Learning",
      "Deep Learning",
      "Regresión",
      "Clasificación",
      "Clustering",
      "Redes neuronales",
      "CNN",
      "Evaluación de modelos",
    ],
    estado: "Uso habitual",
  },
  {
    numero: "02",
    categoria: "Programación y datos",
    descripcion:
      "Preparación, transformación, exploración y análisis de datos mediante programación y consultas estructuradas.",
    habilidades: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Limpieza de datos",
      "Análisis exploratorio",
      "Preprocesamiento",
      "Visualización de datos",
    ],
    estado: "Aplicado en proyectos",
  },
  {
    numero: "03",
    categoria: "Frameworks y bibliotecas",
    descripcion:
      "Herramientas utilizadas para construir modelos de Machine Learning y Deep Learning, evaluar resultados y visualizar información.",
    habilidades: [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "Matplotlib",
      "Seaborn",
    ],
    estado: "Uso habitual",
  },
  {
    numero: "04",
    categoria: "Cloud y bases de datos",
    descripcion:
      "Conocimientos en servicios Cloud, almacenamiento, procesamiento de datos y administración de información estructurada.",
    habilidades: [
      "Google Cloud Platform",
      "Microsoft Azure",
      "BigQuery",
      "Cloud Storage",
      "Bases de datos SQL",
      "Cloud Computing",
    ],
    estado: "Uso habitual",
  },
  {
    numero: "05",
    categoria: "Herramientas de desarrollo",
    descripcion:
      "Entornos y herramientas utilizadas para programar, documentar proyectos, controlar versiones y compartir soluciones.",
    habilidades: [
      "Git",
      "GitHub",
      "Google Colab",
      "Jupyter Notebook",
      "Visual Studio Code",
    ],
    estado: "Uso habitual",
  },
  {
    numero: "06",
    categoria: "Desarrollo web",
    descripcion:
      "Tecnologías que estoy incorporando para desarrollar aplicaciones web modernas, responsivas y desplegables en la nube.",
    habilidades: [
      "HTML",
      "CSS",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
    ],
    estado: "Aplicado en proyectos",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090603] text-white xl:pl-40">
      <IndiceLateral />
      {/* Presentación principal */}
      <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
      >
        {/* Luces decorativas */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-orange-600/10 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-44 -right-32 h-[460px] w-[460px] rounded-full bg-amber-500/10 blur-[130px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Información principal */}
          <div>
            {/* Disponibilidad */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-sm font-medium text-white-300">
                Disponible para práctica profesional
              </span>
            </div>

            {/* Saludo */}
            <p className="mb-4 text-lg font-semibold text-orange-400">
              Hola, soy
            </p>

            {/* Nombre */}
            <h1 className="text-5xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Nicolás Sazo Justo
            </h1>

            {/* Título profesional */}
            <h2 className="mt-5 max-w-4xl text-2xl font-semibold leading-tight text-stone-200 sm:text-3xl lg:text-4xl">
              Estudiante de Ingeniería en Informática

              <span className="mt-2 block bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
                Machine Learning, Deep Learning, Datos y Cloud
              </span>
            </h2>

            {/* Descripción */}
            <p className="mt-7 max-w-3xl text-lg leading-8 text-stone-400">
              Estudiante de último semestre de Ingeniería en Informática,
              enfocado en el desarrollo de soluciones basadas en datos,
              inteligencia artificial y tecnologías Cloud. He participado en
              proyectos académicos utilizando Python, SQL, Scikit-learn,
              TensorFlow y servicios Cloud, aplicando modelos predictivos,
              clustering y redes neuronales.
            </p>

            {/* Botones */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://github.com/nicolassazojusto-web?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver proyectos de Nicolás Sazo en GitHub"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-950/50 transition duration-300 hover:-translate-y-1 hover:bg-orange-400"
              >
                Ver proyectos
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="/cv-nicolassazo.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-orange-500/30 bg-orange-500/5 px-6 py-3.5 font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-500/10 hover:text-orange-300"
              >
                Descargar CV
              </a>

              <a
                href="#contacto"
                className="group inline-flex items-center gap-2 rounded-xl border border-stone-700 bg-stone-950/30 px-6 py-3.5 font-bold text-stone-300 transition duration-300 hover:-translate-y-1 hover:border-orange-500/60 hover:bg-orange-500/10 hover:text-orange-300"
              >
                Contactarme

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ⬇
                </span>
              </a>
            </div>

            {/* Tecnologías */}
            <div className="mt-12">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">
                Tecnologías principales
              </p>

              <div className="flex flex-wrap gap-3">
                {tecnologias.map((tecnologia) => (
                  <span
                    key={tecnologia}
                    className="rounded-full border border-orange-500/15 bg-[#17100b] px-4 py-2 text-sm font-medium text-stone-300 transition duration-300 hover:-translate-y-0.5 hover:border-orange-400/50 hover:text-orange-300"
                  >
                    {tecnologia}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tarjeta personal */}
          <div className="mx-auto w-full max-w-sm">
            <div className="relative overflow-hidden rounded-3xl border border-orange-500/15 bg-[#15100c]/95 p-7 shadow-2xl shadow-black/50 backdrop-blur">
              {/* Resplandor de la tarjeta */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-500/15 blur-3xl" />

              {/* Fotografía profesional */}
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-[#24160d] via-[#15100c] to-[#080503]">
                {/* Resplandor decorativo */}
                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/30 via-transparent to-orange-500/5" />

                <Image
                  src="/images/nicolas-sazo2.png"
                  alt="Fotografía profesional de Nicolás Sazo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover object-top"
                />
              </div>

              {/* Datos personales */}
              <div className="relative mt-6">
                <p className="text-xl font-bold text-white">Nicolás Sazo Justo</p>

                <p className="mt-2 text-sm leading-6 text-stone-400">
                  Futuro ingeniero informático especializado en inteligencia
                  artificial y soluciones basadas en datos.
                </p>
              </div>

              {/* Indicadores */}
              <div className="relative mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-orange-500/15 bg-[#0b0704] p-4 transition hover:border-orange-500/35">
                  <p className="text-xl font-bold text-orange-400">2026</p>

                  <p className="mt-1 text-xs text-stone-500">
                    Egreso proyectado
                  </p>
                </div>

                <div className="rounded-xl border border-orange-500/15 bg-[#0b0704] p-4 transition hover:border-orange-500/35">
                  <p className="text-xl font-bold text-orange-400">B2</p>

                  <p className="mt-1 text-xs text-stone-500">
                    Nivel de inglés
                  </p>
                </div>
              </div>

              {/* Línea inferior */}
              <div className="relative mt-6 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

{/*----------------------------------------------------------SEGUNDA PAGINA-------------------------------------------------------------*/}

        {/* Sobre mí */}
        <section
          id="sobre-mi"
          className="relative overflow-hidden border-y border-orange-500/10 bg-[#0d0906] px-6 py-24"
        >
          {/* Efectos decorativos */}
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-orange-600/10 blur-[130px]" />

          <div className="pointer-events-none absolute -bottom-48 right-0 h-96 w-96 rounded-full bg-amber-500/5 blur-[130px]" />

          <div className="relative z-10 mx-auto max-w-6xl">
            {/* Encabezado */}
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
                Sobre mí
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                Tecnología, datos y aprendizaje continuo
              </h2>

              <p className="mt-6 text-lg leading-8 text-stone-400">
                Mi objetivo es transformar conocimientos técnicos en soluciones útiles,
                mientras continúo desarrollándome como futuro profesional del área TI.
              </p>
            </div>

            {/* Contenido principal */}
            <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Descripción */}
              <div className="rounded-3xl border border-orange-500/15 bg-[#17100b]/80 p-7 shadow-2xl shadow-black/20 backdrop-blur sm:p-9">
                <div className="space-y-6 text-lg leading-8 text-stone-400">
                  <p>
                    Soy estudiante de último semestre de{" "}
                    <span className="font-semibold text-white">
                      Ingeniería en Informática en Duoc UC
                    </span>
                    , con especial interés en Inteligencia Artificial, Machine Learning,
                    Deep Learning, análisis de datos y Cloud Computing.
                  </p>

                  <p>
                    Durante mi formación he participado en proyectos académicos
                    relacionados con programación, bases de datos, modelos predictivos,
                    clustering, redes neuronales y servicios Cloud, utilizando
                    tecnologías como{" "}
                    <span className="font-semibold text-orange-300">
                      Python, SQL, Scikit-learn, TensorFlow, Google Cloud y Microsoft
                      Azure
                    </span>
                    .
                  </p>

                  <p>
                    Me caracterizo por mi pensamiento analítico, responsabilidad,
                    adaptabilidad y compromiso con el aprendizaje continuo. Actualmente
                    busco una oportunidad de práctica profesional donde pueda aportar
                    mis conocimientos, enfrentar desafíos reales y seguir
                    desarrollándome en proyectos tecnológicos.
                  </p>
                </div>
              </div>

              {/* Características personales */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <article className="group rounded-2xl border border-stone-800 bg-[#120c08] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-xl font-black text-orange-400">
                    01
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    Pensamiento analítico
                  </h3>

                  <p className="mt-3 leading-7 text-stone-400">
                    Capacidad para analizar información, identificar patrones y
                    proponer soluciones fundamentadas.
                  </p>
                </article>

                <article className="group rounded-2xl border border-stone-800 bg-[#120c08] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-xl font-black text-orange-400">
                    02
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    Aprendizaje continuo
                  </h3>

                  <p className="mt-3 leading-7 text-stone-400">
                    Interés constante por adquirir nuevos conocimientos y adaptarme a
                    tecnologías emergentes.
                  </p>
                </article>

                <article className="group rounded-2xl border border-stone-800 bg-[#120c08] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-xl font-black text-orange-400">
                    03
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    Trabajo en equipo
                  </h3>

                  <p className="mt-3 leading-7 text-stone-400">
                    Disposición para colaborar, comunicar ideas y contribuir al
                    cumplimiento de objetivos comunes.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

{/*----------------------------------------------------------TERCERA PAGINA-------------------------------------------------------------*/}

    {/* Proyectos destacados */}
    <section
      id="proyectos"
      className="relative overflow-hidden border-b border-orange-500/10 bg-[#090603] px-6 py-24"
    >
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-orange-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-amber-500/5 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Encabezado */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
              Portafolio técnico
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Proyectos destacados
            </h2>

            <p className="mt-6 text-lg leading-8 text-stone-400">
              Proyectos académicos donde he aplicado Machine Learning, Deep
              Learning, preparación de datos y evaluación de modelos para resolver
              problemas de clasificación y segmentación.
            </p>
          </div>

          <a
            href="https://github.com/nicolassazojusto-web?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/5 px-5 py-3 font-bold text-orange-300 transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-500/10"
          >
            Ver todos en GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Lista de proyectos */}
        <div className="mt-14 space-y-10">
          {proyectosDestacados.map((proyecto, index) => (
            <article
              key={proyecto.titulo}
              className="group overflow-hidden rounded-3xl border border-orange-500/15 bg-[#15100c] shadow-2xl shadow-black/20 transition duration-300 hover:border-orange-500/35"
            >
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                {/* Imagen del proyecto */}
                <div
                  className={`relative min-h-80 overflow-hidden border-orange-500/10 ${
                    index % 2 === 0
                      ? "lg:border-r"
                      : "lg:order-2 lg:border-l"
                  }`}
                >
                  <Image
                    src={proyecto.imagen}
                    alt={proyecto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-contain p-4 transition duration-300 group-hover:scale-[1.02]"
                  />

                  {/* Capa oscura */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  {/* Número del proyecto */}
                  <div className="absolute left-6 top-6 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-sm font-bold text-white backdrop-blur">
                    Proyecto {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Categoría */}
                  <div className="absolute bottom-6 left-6 rounded-full border border-orange-400/30 bg-orange-500/20 px-4 py-2 text-sm font-bold text-orange-200 backdrop-blur">
                    {proyecto.categoria}
                  </div>
                </div>

                {/* Información */}
                <div
                  className={`p-7 sm:p-9 ${
                    index % 2 !== 0 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                        {proyecto.categoria}
                      </p>

                      <h3 className="mt-3 text-3xl font-black leading-tight text-white">
                        {proyecto.titulo}
                      </h3>
                    </div>

                    <span className="hidden text-4xl font-black text-orange-500/15 sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-5 leading-7 text-stone-400">
                    {proyecto.descripcion}
                  </p>

                  {/* Resultado */}
                  <div className="mt-6 rounded-2xl border border-orange-500/15 bg-orange-500/5 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.15em] text-orange-400">
                      Resultado principal
                    </p>

                    <p className="mt-2 leading-7 text-stone-300">
                      {proyecto.resultado}
                    </p>
                  </div>

                  {/* Métricas */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {proyecto.metricas.map((metrica) => (
                      <div
                        key={metrica.nombre}
                        className="rounded-2xl border border-stone-800 bg-[#0b0704] p-4"
                      >
                        <p className="text-xl font-black text-orange-400 sm:text-2xl">
                          {metrica.valor}
                        </p>

                        <p className="mt-1 text-xs leading-5 text-stone-500">
                          {metrica.nombre}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Competencias demostradas */}
                  <div className="mt-7">
                    <p className="text-sm font-bold uppercase tracking-[0.15em] text-stone-500">
                      Competencias demostradas
                    </p>

                    <ul className="mt-4 space-y-3">
                      {proyecto.competencias.map((competencia) => (
                        <li
                          key={competencia}
                          className="flex items-start gap-3 text-sm leading-6 text-stone-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />

                          {competencia}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tecnologías */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {proyecto.tecnologias.map((tecnologia) => (
                      <span
                        key={tecnologia}
                        className="rounded-full border border-orange-500/15 bg-[#0b0704] px-3 py-1.5 text-xs font-medium text-stone-300"
                      >
                        {tecnologia}
                      </span>
                    ))}
                  </div>

                  {/* Botones */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={proyecto.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-lg shadow-orange-950/40 transition duration-300 hover:-translate-y-1 hover:bg-orange-400"
                    >
                      Ver repositorio
                      <span aria-hidden="true">↗</span>
                    </a>

                    <a
                      href={proyecto.colab}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/5 px-5 py-3 font-bold text-orange-300 transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-500/10"
                    >
                      Abrir en Colab
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mensaje inferior */}
        <div className="mt-12 rounded-3xl border border-stone-800 bg-[#120c08] p-7 text-center">
          <p className="text-lg font-bold text-white">
            Estos son algunos de mis proyectos académicos más relevantes.
          </p>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-stone-400">
            En GitHub podrás encontrar el código, notebooks, documentación y otros
            trabajos relacionados con inteligencia artificial, datos y desarrollo
            de software.
          </p>

          <a
            href="https://github.com/nicolassazojusto-web?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-bold text-orange-400 transition hover:text-orange-300"
          >
            Explorar mi GitHub completo
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

{/*----------------------------------------------------------CUARTA PAGINA-------------------------------------------------------------*/}

{/* Habilidades técnicas */}
<section
  id="habilidades"
  className="relative overflow-hidden border-b border-orange-500/10 bg-[#0d0906] px-6 py-24"
>
  {/* Elementos decorativos */}
  <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-orange-600/10 blur-[140px]" />

  <div className="pointer-events-none absolute -bottom-48 right-0 h-96 w-96 rounded-full bg-amber-500/5 blur-[130px]" />

  <div className="relative z-10 mx-auto max-w-6xl">
    {/* Encabezado */}
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
        Conocimientos y tecnologías
      </p>

      <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
        Habilidades técnicas
      </h2>

      <p className="mt-6 text-lg leading-8 text-stone-400">
        Tecnologías, herramientas y conocimientos que he utilizado durante mi
        formación en Ingeniería en Informática y en el desarrollo de proyectos
        académicos relacionados con inteligencia artificial, datos, Cloud y
        desarrollo de software.
      </p>
    </div>

    {/* Indicadores generales */}
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-orange-500/15 bg-[#15100c] p-5">
        <p className="text-3xl font-black text-orange-400">Python</p>

        <p className="mt-2 text-sm leading-6 text-stone-500">
          Lenguaje principal para análisis de datos e inteligencia artificial.
        </p>
      </div>

      <div className="rounded-2xl border border-orange-500/15 bg-[#15100c] p-5">
        <p className="text-3xl font-black text-orange-400">ML y DL</p>

        <p className="mt-2 text-sm leading-6 text-stone-500">
          Desarrollo y evaluación de modelos predictivos y redes neuronales.
        </p>
      </div>

      <div className="rounded-2xl border border-orange-500/15 bg-[#15100c] p-5">
        <p className="text-3xl font-black text-orange-400">Datos</p>

        <p className="mt-2 text-sm leading-6 text-stone-500">
          Preparación, exploración, transformación y visualización de datos.
        </p>
      </div>

      <div className="rounded-2xl border border-orange-500/15 bg-[#15100c] p-5">
        <p className="text-3xl font-black text-orange-400">Cloud</p>

        <p className="mt-2 text-sm leading-6 text-stone-500">
          Conocimientos en servicios de Google Cloud y Microsoft Azure.
        </p>
      </div>
    </div>

    {/* Categorías de habilidades */}
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {habilidadesTecnicas.map((grupo) => (
        <article
          key={grupo.categoria}
          className="group flex flex-col rounded-3xl border border-stone-800 bg-[#15100c] p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-950/20"
        >
          {/* Cabecera de la tarjeta */}
          <div className="flex items-start justify-between gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 font-black text-orange-400">
              {grupo.numero}
            </div>

            <span
              className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                grupo.estado === "Actualmente aprendiendo"
                  ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                  : grupo.estado === "Formación académica"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              }`}
            >
              {grupo.estado}
            </span>
          </div>

          {/* Información */}
          <h3 className="mt-6 text-2xl font-black text-white">
            {grupo.categoria}
          </h3>

          <p className="mt-3 flex-1 leading-7 text-stone-400">
            {grupo.descripcion}
          </p>

          {/* Tecnologías */}
          <div className="mt-6 flex flex-wrap gap-2">
            {grupo.habilidades.map((habilidad) => (
              <span
                key={habilidad}
                className="rounded-full border border-orange-500/15 bg-[#0b0704] px-3 py-1.5 text-sm font-medium text-stone-300 transition duration-300 hover:border-orange-400/50 hover:text-orange-300"
              >
                {habilidad}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>

    {/* Competencias complementarias */}
    <div className="mt-10 rounded-3xl border border-orange-500/15 bg-[#15100c] p-7 sm:p-9">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Más allá de la tecnología
          </p>

          <h3 className="mt-3 text-3xl font-black text-white">
            Competencias para integrarme a un equipo TI
          </h3>

          <p className="mt-4 leading-7 text-stone-400">
            Además de mis conocimientos técnicos, he desarrollado competencias
            personales que me permiten enfrentar desafíos, aprender nuevas
            tecnologías y colaborar en entornos profesionales.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Pensamiento analítico",
            "Resolución de problemas",
            "Trabajo en equipo",
            "Aprendizaje continuo",
            "Adaptabilidad",
            "Responsabilidad",
            "Proactividad",
            "Orientación a resultados",
          ].map((competencia) => (
            <div
              key={competencia}
              className="flex items-center gap-3 rounded-xl border border-stone-800 bg-[#0b0704] px-4 py-3"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-xs font-black text-orange-400">
                ✓
              </span>

              <p className="text-sm font-medium text-stone-300">
                {competencia}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Mensaje final */}
    <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-orange-500/15 bg-orange-500/5 p-7 sm:flex-row sm:items-center">
      <div>
        <p className="text-xl font-bold text-white">
          Continúo fortaleciendo mis conocimientos.
        </p>

        <p className="mt-2 max-w-2xl leading-7 text-stone-400">
          Actualmente estoy profundizando en inteligencia artificial, bases de datos, ciberseguridad y tecnologías
          Cloud.
        </p>
      </div>

      <a
        href="#certificaciones"
        className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-5 py-3 font-bold text-orange-300 transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-500/20"
      >
        Ver certificaciones
        <span aria-hidden="true">↓</span>
      </a>
    </div>
  </div>
</section>

{/*----------------------------------------------------------QUINTA PAGINA-------------------------------------------------------------*/}

{/* Certificaciones */}
<section
  id="certificaciones"
  className="relative overflow-hidden border-b border-orange-500/10 bg-[#090603] px-6 py-24"
>
  {/* Resplandores decorativos */}
  <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-orange-600/10 blur-[140px]" />

  <div className="pointer-events-none absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-amber-500/5 blur-[130px]" />

  <div className="relative z-10 mx-auto max-w-6xl">
    {/* Encabezado */}
    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
          Aprendizaje continuo
        </p>

        <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
          Certificaciones profesionales
        </h2>

        <p className="mt-6 text-lg leading-8 text-stone-400">
          Credenciales que complementan mi formación en Ingeniería en
          Informática y respaldan mis conocimientos en inteligencia artificial,
          Cloud Computing, inteligencia artificial generativa y
          ciberseguridad.
        </p>
      </div>

      {/* Indicador */}
      <div className="inline-flex w-fit items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />

          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>

        <span className="text-sm font-medium text-emerald-300">
          Formación en constante actualización
        </span>
      </div>
    </div>

    {/* Resumen de áreas */}
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          nombre: "Inteligencia Artificial",
          detalle: "Fundamentos y aplicaciones de IA",
        },
        {
          nombre: "Cloud Computing",
          detalle: "Servicios y fundamentos de Azure",
        },
        {
          nombre: "IA Generativa",
          detalle: "Modelos generativos y buenas prácticas",
        },
        {
          nombre: "Ciberseguridad",
          detalle: "Concientización, riesgos y controles",
        },
      ].map((area) => (
        <article
          key={area.nombre}
          className="rounded-2xl border border-orange-500/15 bg-[#15100c] p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40"
        >
          <p className="font-bold text-orange-300">{area.nombre}</p>

          <p className="mt-2 text-sm leading-6 text-stone-500">
            {area.detalle}
          </p>
        </article>
      ))}
    </div>

    {/* Contador */}
    <div className="mt-10 flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-2xl font-black text-orange-400">
        {certificaciones.length}
      </div>

      <div>
        <p className="font-bold text-white">Credenciales obtenidas</p>

        <p className="mt-1 text-sm text-stone-500">
          Microsoft y CertiProf
        </p>
      </div>
    </div>

    {/* Tarjetas */}
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {certificaciones.map((certificacion, index) => (
        <article
          key={certificacion.titulo}
          className="group relative flex flex-col overflow-hidden rounded-3xl border border-stone-800 bg-[#15100c] p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-950/20"
        >
          {/* Luz decorativa */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl transition duration-300 group-hover:bg-orange-500/20" />

          {/* Cabecera */}
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex min-h-14 min-w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 px-3 text-center">
              <span className="text-sm font-black text-orange-400">
                {certificacion.codigo}
              </span>
            </div>

            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-300">
              {certificacion.tipo}
            </span>
          </div>

          {/* Emisor */}
          <p className="relative mt-6 text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
            {certificacion.emisor}
          </p>

          {/* Título */}
          <h3 className="relative mt-3 text-2xl font-black leading-tight text-white">
            {certificacion.titulo}
          </h3>

          {/* Área */}
          <p className="relative mt-3 text-sm font-semibold text-stone-500">
            {certificacion.area}
          </p>

          {/* Descripción */}
          <p className="relative mt-5 flex-1 leading-7 text-stone-400">
            {certificacion.descripcion}
          </p>

          {/* Separador */}
          <div className="relative my-6 h-px bg-gradient-to-r from-orange-500/40 via-orange-500/10 to-transparent" />

          {/* Pie de tarjeta */}
          <div className="relative flex items-center justify-between gap-4">
            <a
              href={certificacion.enlace}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver credencial de ${certificacion.titulo}`}
              className="inline-flex items-center gap-2 font-bold text-orange-400 transition duration-300 hover:text-orange-300"
            >
              Ver credencial

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>

            <span className="text-xs font-bold tracking-[0.2em] text-stone-700">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

{/*----------------------------------------------------------SEXTA PAGINA-------------------------------------------------------------*/}
      {/* Contacto */}
      <section
        id="contacto"
        className="relative overflow-hidden border-t border-orange-500/10 bg-[#0d0906] px-6 py-24"
      >
        {/* Luces decorativas */}
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-orange-600/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
            {/* Información */}
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
                Contacto
              </p>

              <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-tight text-white sm:text-4xl">
                ¿Necesitas un practicante Informático?
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-400">
                Actualmente estoy disponible para realizar mi práctica profesional y
                participar en proyectos relacionados con desarrollo de software,
                inteligencia artificial, Machine Learning, datos y tecnologías
                Cloud.
              </p>

              <p className="mt-4 max-w-2xl leading-7 text-stone-500">
                Puedes contactarme por correo electrónico o conectar conmigo a través
                de LinkedIn.
              </p>

              {/* Botones */}
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=nicolassazojusto@gmail.com&su=Oportunidad%20profesional%20desde%20tu%20portafolio&body=Hola%20Nicol%C3%A1s%2C%0A%0AHe%20revisado%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo%20sobre%20una%20oportunidad%20profesional.%0A%0ASaludos."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-950/50 transition duration-300 hover:-translate-y-1 hover:bg-orange-400"
                >
                  Enviar correo
                  <span>↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/nicolasazojusto/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/5 px-6 py-3.5 font-bold text-orange-300 transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-500/10"
                >
                  Ver LinkedIn
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Tarjeta de contacto */}
            <div className="rounded-3xl border border-orange-500/15 bg-[#17100b] p-7 shadow-2xl shadow-black/30">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                Información de contacto
              </p>

              <div className="mt-7 space-y-5">
                {/* Correo */}
                <a
                  href="mailto:nicolassazojusto@gmail.com"
                  className="group flex items-center gap-4 rounded-2xl border border-stone-800 bg-[#0b0704] p-5 transition duration-300 hover:border-orange-500/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-xl text-orange-400">
                    @
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-stone-500">Correo electrónico</p>

                    <p className="mt-1 break-all font-semibold text-stone-200 transition group-hover:text-orange-300">
                      nicolassazojusto@gmail.com
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/nicolasazojusto/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-stone-800 bg-[#0b0704] p-5 transition duration-300 hover:border-orange-500/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 font-bold text-orange-400">
                    in
                  </div>

                  <div>
                    <p className="text-sm text-stone-500">LinkedIn</p>

                    <p className="mt-1 font-semibold text-stone-200 transition group-hover:text-orange-300">
                      Nicolás Sazo Justo
                    </p>
                  </div>
                </a>

                {/* Numero */}
                <div className="flex items-center gap-4 rounded-2xl border border-stone-800 bg-[#0b0704] p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-xl text-orange-400">
                    ✆
                  </div>

                  <div>
                    <p className="text-sm text-stone-500">Número</p>

                    <p className="mt-1 font-semibold text-stone-200">
                      +56 9 4269 3890
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}