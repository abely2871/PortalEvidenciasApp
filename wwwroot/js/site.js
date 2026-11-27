document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "portal_evidencias_utc_v1";

    const estadoInicial = {
        perfil: {
            nombre: "Abel Alexander Yanez Rodriguez",
            matricula: "202610482",
            telefono: "844 123 4567",
            correo: "alumnos@ut.edu.mx",
            ine: "YARA08010105H100",
            curp: "YARA080101HCLNDR09",
            nacimiento: "2008-01-01",
            foto: ""
        },
        materias: [
            { id: 1, nombre: "Desarrollo de Aplicaciones Web", cuatrimestre: "4° Cuatrimestre", calificacion: 9.6 },
            { id: 2, nombre: "Base de Datos Avanzadas", cuatrimestre: "4° Cuatrimestre", calificacion: 9.2 },
            { id: 3, nombre: "Ingeniería de Software", cuatrimestre: "4° Cuatrimestre", calificacion: 9.5 }
        ],
        actividades: [
            { id: 1, titulo: "Hackathon Institucional UTC", tipo: "Académico / Tecnología", horas: 35, fecha: "2026-10-12" },
            { id: 2, titulo: "Taller de Modelado 3D y Motores Gráficos", tipo: "Taller Cultural / Técnico", horas: 25, fecha: "2026-09-20" },
            { id: 3, titulo: "Torneo Deportivo Interuniversitario", tipo: "Deportivo", horas: 15, fecha: "2026-08-15" }
        ],
        proyectos: [
            { id: 1, titulo: "Portal de Evidencias Institucional", tecnologia: "ASP.NET Core MVC, HTML5, CSS3, JS", descripcion: "Sistema web integral para control de expediente académico y evidencias.", estado: "Completado" },
            { id: 2, titulo: "Gestor de Casos Jurídicos CRUD", tecnologia: "C#, Entity Framework Core, SQL Server", descripcion: "Plataforma web con base de datos relacional y vistas Razor.", estado: "En curso" },
            { id: 3, titulo: "Simulador de Cola Bancaria GUI", tecnologia: "Python, Tkinter", descripcion: "Aplicación visual de estructuras de datos y atención por turnos.", estado: "Completado" }
        ],
        evidencias: [
            { id: 1, titulo: "Constancia de Participación Hackathon", categoria: "Extracurricular", archivo: "constancia_hackathon_2026.pdf", estado: "Validada" },
            { id: 2, titulo: "Documentación Saber Hacer Unidad 3", categoria: "Proyecto Integrador", archivo: "saber_hacer_u3.docx", estado: "Validada" },
            { id: 3, titulo: "Diagrama Entidad-Relación SQL", categoria: "Formación Académica", archivo: "modelo_bd_utc.png", estado: "En revisión" },
            { id: 4, titulo: "Certificado Taller de Desarrollo Web", categoria: "Extracurricular", archivo: "certificado_web.pdf", estado: "Validada" }
        ]
    };

    function cargarDatos() {
        try {
            const guardado = localStorage.getItem(STORAGE_KEY);
            return guardado ? JSON.parse(guardado) : structuredClone(estadoInicial);
        } catch {
            return structuredClone(estadoInicial);
        }
    }

    let datos = cargarDatos();

    function guardarDatos() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
        actualizarContadores();
    }

    // --- ELEMENTOS DE NAVEGACIÓN Y ACCESO ---
    const vistaLogin = document.getElementById("vistaLogin");
    const vistaPortal = document.getElementById("vistaPortal");
    const tabLogin = document.getElementById("tabLogin");
    const tabRegistro = document.getElementById("tabRegistro");
    const formLogin = document.getElementById("formLogin");
    const formRegistro = document.getElementById("formRegistro");
    const enlaceOlvido = document.getElementById("enlaceOlvido");
    const mensajeAcceso = document.getElementById("mensajeAcceso");

    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("activa");
        tabRegistro.classList.remove("activa");
        formLogin.style.display = "block";
        formRegistro.style.display = "none";
        mensajeAcceso.textContent = "";
    });

    tabRegistro.addEventListener("click", () => {
        tabRegistro.classList.add("activa");
        tabLogin.classList.remove("activa");
        formRegistro.style.display = "block";
        formLogin.style.display = "none";
        mensajeAcceso.textContent = "";
    });

    enlaceOlvido.addEventListener("click", () => {
        mensajeAcceso.textContent = "Se envió un enlace de recuperación a tu correo institucional.";
    });

    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
        entrarAlPortal();
    });

    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("regNombre").value.trim();
        const matricula = document.getElementById("regMatricula").value.trim();
        const correo = document.getElementById("regCorreo").value.trim();

        if (nombre) datos.perfil.nombre = nombre;
        if (matricula) datos.perfil.matricula = matricula;
        if (correo) datos.perfil.correo = correo;

        guardarDatos();
        cargarFormularioPerfil();
        entrarAlPortal();
    });

    function entrarAlPortal() {
        vistaLogin.classList.remove("activa");
        vistaPortal.classList.add("activa");
        mostrarSeccion("perfil", "Perfil del Alumno");
    }

    document.getElementById("btnSalir").addEventListener("click", () => {
        vistaPortal.classList.remove("activa");
        vistaLogin.classList.add("activa");
    });

    // --- CONTADORES SUPERIORES ---
    function actualizarContadores() {
        const totalHoras = datos.actividades.reduce((acc, item) => acc + Number(item.horas || 0), 0);
        document.getElementById("contadorProyectos").textContent = datos.proyectos.length;
        document.getElementById("contadorHoras").textContent = `${totalHoras}h`;
        document.getElementById("contadorEvidencias").textContent = datos.evidencias.length;
    }

    // --- PERFIL DEL ALUMNO ---
    const inputFoto = document.getElementById("inputFoto");
    const avatarVista = document.getElementById("avatarVista");

    function renderizarAvatar() {
        if (datos.perfil.foto) {
            avatarVista.innerHTML = `<img src="${datos.perfil.foto}" alt="Foto de perfil" />`;
        } else {
            avatarVista.textContent = "👤";
        }
    }

    function cargarFormularioPerfil() {
        document.getElementById("nombreCompleto").value = datos.perfil.nombre;
        document.getElementById("matricula").value = datos.perfil.matricula;
        document.getElementById("telefono").value = datos.perfil.telefono;
        document.getElementById("correoPerfil").value = datos.perfil.correo;
        document.getElementById("ine").value = datos.perfil.ine;
        document.getElementById("curp").value = datos.perfil.curp;
        document.getElementById("fechaNacimiento").value = datos.perfil.nacimiento;
        renderizarAvatar();
    }

    document.getElementById("btnCambiarFoto").addEventListener("click", () => {
        inputFoto.click();
    });

    inputFoto.addEventListener("change", (e) => {
        const archivo = e.target.files[0];
        if (!archivo) return;
        const lector = new FileReader();
        lector.onload = () => {
            datos.perfil.foto = lector.result;
            guardarDatos();
            renderizarAvatar();
        };
        lector.readAsDataURL(archivo);
    });

    document.getElementById("btnGuardarPerfil").addEventListener("click", () => {
        datos.perfil.nombre = document.getElementById("nombreCompleto").value.trim();
        datos.perfil.matricula = document.getElementById("matricula").value.trim();
        datos.perfil.telefono = document.getElementById("telefono").value.trim();
        datos.perfil.correo = document.getElementById("correoPerfil").value.trim();
        datos.perfil.ine = document.getElementById("ine").value.trim();
        datos.perfil.curp = document.getElementById("curp").value.trim();
        datos.perfil.nacimiento = document.getElementById("fechaNacimiento").value;

        guardarDatos();
        document.getElementById("mensajePerfil").textContent = "Perfil guardado correctamente en el sistema.";
    });

    // --- FORMACIÓN ACADÉMICA ---
    function renderizarMaterias() {
        const lista = document.getElementById("listaMaterias");
        lista.innerHTML = "";

        let suma = 0;
        datos.materias.forEach((m) => {
            suma += Number(m.calificacion);
            const div = document.createElement("div");
            div.className = "item-registro";
            div.innerHTML = `
        <div class="item-info">
          <h4>${m.nombre}</h4>
          <p>${m.cuatrimestre} · Calificación: <strong>${Number(m.calificacion).toFixed(1)}</strong></p>
          <span class="badge badge-verde">Aprobada</span>
        </div>
        <button type="button" class="btn-eliminar" data-id="${m.id}">Eliminar</button>
      `;
            div.querySelector("button").addEventListener("click", () => {
                datos.materias = datos.materias.filter((x) => x.id !== m.id);
                guardarDatos();
                renderizarMaterias();
            });
            lista.appendChild(div);
        });

        const promedio = datos.materias.length ? (suma / datos.materias.length).toFixed(2) : "0.00";
        document.getElementById("promedioGeneral").textContent = promedio;
    }

    document.getElementById("formMateria").addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("materiaNombre").value.trim();
        const cuatrimestre = document.getElementById("materiaCuatri").value.trim();
        const calificacion = parseFloat(document.getElementById("materiaCalif").value);

        if (!nombre || isNaN(calificacion)) return;

        datos.materias.push({
            id: Date.now(),
            nombre,
            cuatrimestre: cuatrimestre || "4° Cuatrimestre",
            calificacion
        });

        e.target.reset();
        guardarDatos();
        renderizarMaterias();
    });

    // --- ACTIVIDADES EXTRACURRICULARES ---
    function renderizarActividades() {
        const lista = document.getElementById("listaActividades");
        lista.innerHTML = "";

        datos.actividades.forEach((act) => {
            const div = document.createElement("div");
            div.className = "item-registro";
            div.innerHTML = `
        <div class="item-info">
          <h4>${act.titulo}</h4>
          <p>${act.tipo} · Fecha: ${act.fecha}</p>
          <span class="badge badge-naranja">+${act.horas} horas acreditadas</span>
        </div>
        <button type="button" class="btn-eliminar">Eliminar</button>
      `;
            div.querySelector("button").addEventListener("click", () => {
                datos.actividades = datos.actividades.filter((x) => x.id !== act.id);
                guardarDatos();
                renderizarActividades();
            });
            lista.appendChild(div);
        });
    }

    document.getElementById("formActividad").addEventListener("submit", (e) => {
        e.preventDefault();
        const titulo = document.getElementById("actTitulo").value.trim();
        const tipo = document.getElementById("actTipo").value;
        const horas = parseInt(document.getElementById("actHoras").value, 10);
        const fecha = document.getElementById("actFecha").value || "2026-11-19";

        if (!titulo || isNaN(horas)) return;

        datos.actividades.push({
            id: Date.now(),
            titulo,
            tipo,
            horas,
            fecha
        });

        e.target.reset();
        guardarDatos();
        renderizarActividades();
    });

    // --- PROYECTOS ---
    function renderizarProyectos() {
        const lista = document.getElementById("listaProyectos");
        lista.innerHTML = "";

        datos.proyectos.forEach((proy) => {
            const claseBadge = proy.estado === "Completado" ? "badge-verde" : "badge-naranja";
            const div = document.createElement("div");
            div.className = "item-registro";
            div.innerHTML = `
        <div class="item-info">
          <h4>${proy.titulo}</h4>
          <p><strong>Stack:</strong> ${proy.tecnologia}</p>
          <p>${proy.descripcion}</p>
          <span class="badge ${claseBadge}">${proy.estado}</span>
        </div>
        <button type="button" class="btn-eliminar">Eliminar</button>
      `;
            div.querySelector("button").addEventListener("click", () => {
                datos.proyectos = datos.proyectos.filter((x) => x.id !== proy.id);
                guardarDatos();
                renderizarProyectos();
            });
            lista.appendChild(div);
        });
    }

    document.getElementById("formProyecto").addEventListener("submit", (e) => {
        e.preventDefault();
        const titulo = document.getElementById("proyTitulo").value.trim();
        const tecnologia = document.getElementById("proyTech").value.trim();
        const descripcion = document.getElementById("proyDesc").value.trim();
        const estado = document.getElementById("proyEstado").value;

        if (!titulo) return;

        datos.proyectos.push({
            id: Date.now(),
            titulo,
            tecnologia: tecnologia || "Web / C#",
            descripcion: descripcion || "Proyecto académico registrado en el portal.",
            estado
        });

        e.target.reset();
        guardarDatos();
        renderizarProyectos();
    });

    // --- EVIDENCIAS ---
    function renderizarEvidencias() {
        const lista = document.getElementById("listaEvidencias");
        lista.innerHTML = "";

        datos.evidencias.forEach((ev) => {
            const claseBadge = ev.estado === "Validada" ? "badge-verde" : "badge-naranja";
            const div = document.createElement("div");
            div.className = "item-registro";
            div.innerHTML = `
        <div class="item-info">
          <h4>${ev.titulo}</h4>
          <p>${ev.categoria} · Archivo: <strong>${ev.archivo}</strong></p>
          <span class="badge ${claseBadge}">${ev.estado}</span>
        </div>
        <button type="button" class="btn-eliminar">Eliminar</button>
      `;
            div.querySelector("button").addEventListener("click", () => {
                datos.evidencias = datos.evidencias.filter((x) => x.id !== ev.id);
                guardarDatos();
                renderizarEvidencias();
            });
            lista.appendChild(div);
        });
    }

    document.getElementById("formEvidencia").addEventListener("submit", (e) => {
        e.preventDefault();
        const titulo = document.getElementById("evTitulo").value.trim();
        const categoria = document.getElementById("evCategoria").value;
        const inputArchivo = document.getElementById("evArchivo");
        const nombreArchivo = inputArchivo.files.length ? inputArchivo.files[0].name : "documento_evidencia.pdf";

        if (!titulo) return;

        datos.evidencias.push({
            id: Date.now(),
            titulo,
            categoria,
            archivo: nombreArchivo,
            estado: "Validada"
        });

        e.target.reset();
        guardarDatos();
        renderizarEvidencias();
    });

    // --- NAVEGACIÓN INFERIOR ---
    const navButtons = document.querySelectorAll(".nav-item[data-seccion]");
    const seccionesPortal = document.querySelectorAll(".subseccion-portal");
    const tituloSeccion = document.getElementById("tituloSeccion");

    function mostrarSeccion(nombreSeccion, tituloTexto) {
        seccionesPortal.forEach((sec) => {
            sec.style.display = sec.dataset.seccion === nombreSeccion ? "block" : "none";
        });
        navButtons.forEach((btn) => {
            btn.classList.toggle("activo", btn.dataset.seccion === nombreSeccion);
        });
        if (tituloTexto) tituloSeccion.textContent = tituloTexto;
    }

    navButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            mostrarSeccion(btn.dataset.seccion, btn.dataset.titulo);
        });
    });

    // --- MODAL RESUMEN EJECUTIVO ---
    const modalResumen = document.getElementById("modalResumen");
    const contenidoResumen = document.getElementById("contenidoResumen");

    document.getElementById("btnResumen").addEventListener("click", () => {
        const totalHoras = datos.actividades.reduce((acc, item) => acc + Number(item.horas || 0), 0);
        const promedio = datos.materias.length
            ? (datos.materias.reduce((acc, m) => acc + Number(m.calificacion), 0) / datos.materias.length).toFixed(2)
            : "0.00";

        contenidoResumen.innerHTML = `
      <p><strong>Alumno:</strong> ${datos.perfil.nombre}</p>
      <p><strong>Matrícula:</strong> ${datos.perfil.matricula}</p>
      <p><strong>Correo:</strong> ${datos.perfil.correo}</p>
      <p><strong>CURP:</strong> ${datos.perfil.curp}</p>
      <hr style="margin: 12px 0; border: none; border-top: 1px solid #e5e7eb;" />
      <p><strong>Promedio Académico:</strong> ${promedio} (${datos.materias.length} materias)</p>
      <p><strong>Horas Extracurriculares:</strong> ${totalHoras} horas acumuladas</p>
      <p><strong>Proyectos Registrados:</strong> ${datos.proyectos.length}</p>
      <p><strong>Evidencias Cargadas:</strong> ${datos.evidencias.length}</p>
    `;
        modalResumen.classList.add("abierto");
    });

    document.getElementById("btnCerrarResumen").addEventListener("click", () => {
        modalResumen.classList.remove("abierto");
    });

    document.getElementById("btnImprimirResumen").addEventListener("click", () => {
        window.print();
    });

    // --- INICIALIZAR TODO ---
    cargarFormularioPerfil();
    renderizarMaterias();
    renderizarActividades();
    renderizarProyectos();
    renderizarEvidencias();
    actualizarContadores();
});