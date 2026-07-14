"use client";

import {
  useEffect,
  useState,
  type MouseEvent,
} from "react";

const secciones = [
  {
    id: "inicio",
    numero: "01",
    nombre: "Inicio",
    nombreCorto: "Inicio",
  },
  {
    id: "sobre-mi",
    numero: "02",
    nombre: "Sobre mí",
    nombreCorto: "Perfil",
  },
  {
    id: "proyectos",
    numero: "03",
    nombre: "Proyectos",
    nombreCorto: "Proyectos",
  },
  {
    id: "habilidades",
    numero: "04",
    nombre: "Habilidades",
    nombreCorto: "Skills",
  },
  {
    id: "certificaciones",
    numero: "05",
    nombre: "Certificaciones",
    nombreCorto: "Certificados",
  },
  {
    id: "contacto",
    numero: "06",
    nombre: "Contacto",
    nombreCorto: "Contacto",
  },
] as const;

type SeccionId = (typeof secciones)[number]["id"];

export default function IndiceLateral() {
  const [seccionActiva, setSeccionActiva] =
    useState<SeccionId>("inicio");

  useEffect(() => {
    let animationFrame: number | null = null;

    const detectarSeccion = () => {
      /*
       * Punto de referencia utilizado para determinar
       * qué sección está viendo el visitante.
       */
      const puntoDeLectura = window.innerHeight * 0.38;

      let seccionEncontrada: SeccionId = "inicio";

      for (const seccion of secciones) {
        const elemento = document.getElementById(seccion.id);

        if (!elemento) {
          continue;
        }

        const posicion = elemento.getBoundingClientRect();

        if (
          posicion.top <= puntoDeLectura &&
          posicion.bottom > puntoDeLectura
        ) {
          seccionEncontrada = seccion.id;
          break;
        }

        if (posicion.top <= puntoDeLectura) {
          seccionEncontrada = seccion.id;
        }
      }

      /*
       * Activa Contacto cuando el usuario llega
       * prácticamente al final de la página.
       */
      const llegoAlFinal =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20;

      if (llegoAlFinal) {
        seccionEncontrada = "contacto";
      }

      setSeccionActiva(seccionEncontrada);
      animationFrame = null;
    };

    const manejarMovimiento = () => {
      if (animationFrame !== null) {
        return;
      }

      animationFrame =
        window.requestAnimationFrame(detectarSeccion);
    };

    detectarSeccion();

    window.addEventListener("scroll", manejarMovimiento, {
      passive: true,
    });

    window.addEventListener("resize", manejarMovimiento);

    return () => {
      window.removeEventListener(
        "scroll",
        manejarMovimiento,
      );

      window.removeEventListener(
        "resize",
        manejarMovimiento,
      );

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  const irASeccion = (
    evento: MouseEvent<HTMLAnchorElement>,
    id: SeccionId,
  ) => {
    evento.preventDefault();

    const elemento = document.getElementById(id);

    if (!elemento) {
      return;
    }

    elemento.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${id}`);
    setSeccionActiva(id);
  };

  return (
    <>
      {/* Índice lateral para computadores */}
      <aside className="fixed left-4 top-1/2 z-50 hidden w-44 -translate-y-1/2 xl:block">
        <div className="overflow-hidden rounded-3xl border border-orange-500/20 bg-[#100b07]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
          {/* Encabezado */}
          <div className="mb-4 border-b border-stone-800 pb-4 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
              Portafolio
            </p>

            <p className="mt-1 text-xs text-stone-600">
              Navegación
            </p>
          </div>

          <nav
            aria-label="Índice del portafolio"
            className="relative"
          >
            {/* Línea central */}
            <div className="absolute bottom-5 left-[9px] top-5 w-px bg-stone-800" />

            <div className="relative space-y-1">
              {secciones.map((seccion) => {
                const activa =
                  seccionActiva === seccion.id;

                return (
                  <a
                    key={seccion.id}
                    href={`#${seccion.id}`}
                    onClick={(evento) =>
                      irASeccion(evento, seccion.id)
                    }
                    aria-current={
                      activa ? "location" : undefined
                    }
                    className={`group flex items-center gap-3 rounded-xl px-1 py-2.5 transition duration-300 ${
                      activa
                        ? "bg-orange-500/10"
                        : "hover:bg-white/[0.03]"
                    }`}
                  >
                    {/* Punto indicador */}
                    <span
                      className={`relative z-10 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                        activa
                          ? "border-orange-400 bg-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.65)]"
                          : "border-stone-700 bg-[#100b07] group-hover:border-orange-500/60"
                      }`}
                    >
                      {activa && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                    </span>

                    {/* Texto */}
                    <span className="min-w-0">
                      <span
                        className={`block text-[9px] font-black tracking-[0.18em] ${
                          activa
                            ? "text-orange-500"
                            : "text-stone-700"
                        }`}
                      >
                        {seccion.numero}
                      </span>

                      <span
                        className={`block truncate text-sm transition duration-300 ${
                          activa
                            ? "font-bold text-orange-300"
                            : "font-medium text-stone-500 group-hover:text-stone-200"
                        }`}
                      >
                        {seccion.nombre}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Regresar al inicio */}
          <div className="mt-4 border-t border-stone-800 pt-4">
            <a
              href="#inicio"
              onClick={(evento) =>
                irASeccion(evento, "inicio")
              }
              className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-stone-600 transition duration-300 hover:bg-orange-500/10 hover:text-orange-400"
            >
              <span aria-hidden="true">↑</span>
              Volver arriba
            </a>
          </div>
        </div>
      </aside>

      {/* Navegación inferior para celulares y tablets */}
      <nav
        aria-label="Navegación móvil del portafolio"
        className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-20px)] max-w-2xl -translate-x-1/2 rounded-2xl border border-orange-500/20 bg-[#100b07]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl xl:hidden"
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          {secciones.map((seccion) => {
            const activa =
              seccionActiva === seccion.id;

            return (
              <a
                key={seccion.id}
                href={`#${seccion.id}`}
                onClick={(evento) =>
                  irASeccion(evento, seccion.id)
                }
                aria-current={
                  activa ? "location" : undefined
                }
                className={`flex min-w-[64px] flex-1 flex-col items-center rounded-xl px-2 py-2 text-center transition duration-300 ${
                  activa
                    ? "bg-orange-500/15 text-orange-300"
                    : "text-stone-600"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition ${
                    activa
                      ? "bg-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.9)]"
                      : "bg-stone-700"
                  }`}
                />

                <span className="mt-1.5 text-[9px] font-bold">
                  {seccion.nombreCorto}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}