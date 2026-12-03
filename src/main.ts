import "./style.css";
import {perfil, tecnologias, proyectos, experiencia, formacion,} from "./data";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
    throw new Error("No se encontró el elemento #app");
}

const escapar = (texto: string): string =>
    texto.replace(/[&<>"']/g, (caracter) => {
        const entidades: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };
        return entidades[caracter];
    });

const enlace = (url: string | undefined, texto: string): string => {
    if (!url) return "";

    return `<a class="enlace-proyecto" href="${escapar(url)}" target="_blank" rel="noopener noreferrer"> ${texto} <span aria-hidden="true">↗</span></a>`;
};

const renderizarTecnologias = (): string =>
    tecnologias.map((grupo) => `<div class="grupo-tecnologias"> <h3>${escapar(grupo.categoria)}</h3> <div class="etiquetas"> ${grupo.elementos.map(
    (elemento) => ` <span class="etiqueta">${escapar(elemento)}</span> `,).join("")}</div></div>`,).join("");


const renderizarProyectos = (): string =>
  proyectos
    .map(
      (proyecto, indice) => `
        <article
          class="tarjeta-proyecto"
          data-proyecto="${indice}"
          tabindex="0"
          role="button"
          aria-label="Ver galería de ${escapar(proyecto.nombre)}"
        >
          <div class="imagen-proyecto">
            <img
              src="${escapar(proyecto.imagenes[0] ?? "")}"
              alt="Imagen del proyecto ${escapar(proyecto.nombre)}"
              loading="lazy"
            />
          </div>

          <div class="contenido-proyecto">
            ${
              proyecto.destacado
                ? '<span class="proyecto-destacado">Proyecto destacado</span>'
                : ""
            }

            <h3>${escapar(proyecto.nombre)}</h3>

            <p>${escapar(proyecto.descripcion)}</p>

            <div class="etiquetas">
              ${proyecto.tecnologias
                .map(
                  (tecnologia) => `
                    <span class="etiqueta">
                      ${escapar(tecnologia)}
                    </span>
                  `,
                )
                .join("")}
            </div>

            <div class="enlaces-proyecto">
              ${enlace(proyecto.github, "GitHub")}
              ${enlace(proyecto.demo, "Ver proyecto")}
            </div>

            <span class="indicador-galeria">
              Ver galería (${proyecto.imagenes.length})
              <span aria-hidden="true">↗</span>
            </span>
          </div>
        </article>
      `,
    )
    .join("");

const renderizarExperiencia = (): string =>
    experiencia.map((item) => `<article class="elemento-historial"><div class="historial-punto"></div>
            <div>
                <h3>${escapar(item.puesto)}</h3>
                <span class="historial-subtitulo">${escapar(item.empresa)} · ${escapar(item.periodo)}</span>
                <p>${escapar(item.descripcion)}</p>
            </div>
            </article>`,).join("");

const renderizarFormacion = (): string =>
    formacion.map((item) => `
            <article class="elemento-historial">
            <div class="historial-punto"></div>
            <div>
                <h3>${escapar(item.titulo)}</h3>
                <span class="historial-subtitulo">
                ${escapar(item.institucion)} · ${escapar(item.periodo)}
                </span>
            </div>
            </article>`,).join("");

app.innerHTML = `
    <main>
        <section class="hero contenedor" id="inicio">
        <div class="hero-contenido">
            <span class="estado-disponibilidad">
            <span class="estado-punto"></span>
            ${escapar(perfil.disponibilidad)}
            </span>

            <p class="hero-etiqueta">${escapar(perfil.ubicacion)}</p>

            <h1>
            Hola, soy <span>${escapar(perfil.nombre)}</span>.
            </h1>

            <h2>${escapar(perfil.profesion)}</h2>

            <p class="hero-descripcion">
            ${escapar(perfil.presentacion)}
            </p>

            <div class="hero-acciones">
            <a class="boton boton-principal" href="#proyectos">
                Ver mis proyectos
                <span aria-hidden="true">↗</span>
            </a>
            
            <a
                class="boton boton-secundario"
                href="#" id="boton-descargar-cv"
                target="_blank"
                rel="noopener noreferrer"
            >
                Ver CV
            </a>
            </div>
        </div>

        <div class="hero-decoracion" aria-hidden="true">
            <img
                class="imagen-perfil"
                src="public/images/perfil.jpeg"
                alt="Fotografía de ${escapar(perfil.nombre)}"
            />
        </div>
        </section>

        <section class="seccion contenedor" id="sobre-mi">
        <div class="encabezado-seccion">
            <span>01 / PRESENTACIÓN</span>
            <h2>Sobre mí</h2>
        </div>

        <div class="sobre-mi-contenido">
            <p>${escapar(perfil.sobreMi)}</p>
        </div>
        </section>

        <section class="seccion contenedor" id="tecnologias">
        <div class="encabezado-seccion">
            <span>02 / HERRAMIENTAS</span>
            <h2>Tecnologías</h2>
            <p>Lenguajes, frameworks y herramientas que utilizo.</p>
        </div>

        <div class="contenedor-tecnologias">
            ${renderizarTecnologias()}
        </div>
        </section>

        <section class="seccion contenedor" id="proyectos">
        <div class="encabezado-seccion">
            <span>03 / TRABAJO</span>
            <h2>Proyectos</h2>
            <p>Algunos de los proyectos en los que he trabajado.</p>
        </div>

        <div class="rejilla-proyectos">
            ${renderizarProyectos()}
        </div>
        </section>

        <section class="seccion contenedor" id="experiencia">
        <div class="encabezado-seccion">
            <span>04 / TRAYECTORIA</span>
            <h2>Experiencia y formación</h2>
        </div>

        <div class="rejilla-trayectoria">
            <div>
            <h3 class="titulo-historial">Experiencia</h3>
            <div class="lista-historial">
                ${renderizarExperiencia()}
            </div>
            </div>

            <div>
            <h3 class="titulo-historial">Formación académica</h3>
            <div class="lista-historial">
                ${renderizarFormacion()}
            </div>
            </div>
        </div>
        </section>

        <section class="seccion contacto contenedor" id="contacto">
        <div class="encabezado-seccion">
            <span>05 / CONTACTO</span>
            <h2>Hablemos.</h2>
        </div>

        <p>
            ¿Tienes una oportunidad o un proyecto en mente?
            Puedes comunicarte conmigo.
        </p>

        <div class="redes-sociales">
            <a target="_blank" rel="noopener noreferrer">
            baitercarlos674@gmail.com
            </a>

            <a href="${escapar(perfil.github)}" target="_blank" rel="noopener noreferrer">
            GitHub ↗
            </a>

            <a href="${escapar(perfil.linkedin)}" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
            </a>
        </div>
        </section>
    </main>

    <footer class="pie-pagina">
        <div class="contenedor pie-contenido">
        <span>© ${new Date().getFullYear()} ${escapar(perfil.nombre)}</span>
        <span>Desarrollado con TypeScript</span>
        </div>
    </footer>

    <dialog class="modal-galeria" id="modal-galeria">
      <div class="modal-contenido">
        <div class="modal-encabezado">
          <div>
            <span class="modal-etiqueta">GALERÍA DEL PROYECTO</span>
            <h2 id="galeria-titulo"></h2>
          </div>

          <button
            class="cerrar-galeria"
            id="cerrar-galeria"
            type="button"
            aria-label="Cerrar galería"
          >
            ✕
          </button>
        </div>

        <div class="galeria-imagenes" id="galeria-imagenes"></div>
      </div>
    </dialog>
    `;
function descargarArchivo() {
  console.log("Entro de la funcion");
  const enlace = document.createElement("a");

  enlace.href = "CV/Hoja de Vida - Carlos Alfredo Baiter Navas.pdf";
  enlace.download = "Hoja de Vida - Carlos Alfredo Baiter Navas.pdf";
  enlace.click();
  console.log("Se esta descargando: ", enlace);
}

const botonCV = app.querySelector("#boton-descargar-cv");

botonCV?.addEventListener("click", (event) => {
    event.preventDefault();
    descargarArchivo();
});

const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const menu = document.querySelector<HTMLDivElement>(".menu");

menuToggle?.addEventListener("click", () => {
    const abierto = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!abierto));
    menu?.classList.toggle("menu-abierto", !abierto);
});

menu?.querySelectorAll("a").forEach((elemento) => {
    elemento.addEventListener("click", () => {
        menu.classList.remove("menu-abierto");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});

const modalGaleria =
  document.querySelector<HTMLDialogElement>("#modal-galeria");

const galeriaTitulo =
  document.querySelector<HTMLHeadingElement>("#galeria-titulo");

const galeriaImagenes =
  document.querySelector<HTMLDivElement>("#galeria-imagenes");

const cerrarGaleria =
  document.querySelector<HTMLButtonElement>("#cerrar-galeria");

const abrirGaleria = (indice: number) => {
  const proyecto = proyectos[indice];

  if (!proyecto || !modalGaleria || !galeriaTitulo || !galeriaImagenes) {
    return;
  }

  galeriaTitulo.textContent = proyecto.nombre;

  galeriaImagenes.innerHTML = proyecto.imagenes
    .map(
      (imagen, i) => `
        <figure class="imagen-galeria">
          <img
            src="${escapar(imagen)}"
            alt="${escapar(proyecto.nombre)} - Imagen ${i + 1}"
          />
          <figcaption>Imagen ${i + 1}</figcaption>
        </figure>
      `,
    )
    .join("");

  modalGaleria.showModal();
};

document.querySelectorAll<HTMLElement>(".tarjeta-proyecto").forEach(
  (tarjeta) => {
    tarjeta.addEventListener("click", (evento) => {
      const objetivo = evento.target as HTMLElement;

      // Permitir que los enlaces funcionen normalmente.
      if (objetivo.closest("a")) return;

      const indice = Number(tarjeta.dataset.proyecto);

      abrirGaleria(indice);
    });

    tarjeta.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();

        abrirGaleria(Number(tarjeta.dataset.proyecto));
      }
    });
  },
);

cerrarGaleria?.addEventListener("click", () => {
  modalGaleria?.close();
});

// Cerrar al hacer clic fuera del contenido.
modalGaleria?.addEventListener("click", (evento) => {
  if (evento.target === modalGaleria) {
    modalGaleria.close();
  }
});
