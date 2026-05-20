// =======================
// CLASE CIUDAD
// =======================

class Ciudad {

  constructor(
    nombre,
    lat,
    lon,
    img
  ) {

    this.nombre = nombre;
    this.lat = lat;
    this.lon = lon;
    this.img = img;
  }
}

// =======================
// CLASE PRINCIPAL
// =======================

class WeatherApp {

  constructor() {

    this.ciudades = [

      new Ciudad(
        "Frozen",
        64.14,
        -21.94,
        "assets/img/frozen.jpg"
      ),

      new Ciudad(
        "Mohana",
        -17.71,
        178.06,
        "assets/img/mohana.jpg"
      ),

      new Ciudad(
        "Zootopia",
        40.71,
        -74.00,
        "assets/img/zootopia.jpg"
      ),

      new Ciudad(
        "Encanto",
        4.71,
        -74.07,
        "assets/img/encanto.jpg"
      ),

      new Ciudad(
        "Hercules",
        37.98,
        23.72,
        "assets/img/hercules.jpg"
      ),

      new Ciudad(
        "Dumbo",
        48.85,
        2.35,
        "assets/img/dumbo.jpg"
      ),

      new Ciudad(
        "Bambi",
        52.52,
        13.40,
        "assets/img/bambi.jpg"
      ),

      new Ciudad(
        "Mulan",
        39.90,
        116.40,
        "assets/img/mulan.jpg"
      ),

      new Ciudad(
        "Pocahontas",
        36.85,
        -76.28,
        "assets/img/pocahontas.jpg"
      ),

      new Ciudad(
        "Bolt",
        34.05,
        -118.24,
        "assets/img/bolt.jpg"
      )
    ];

    this.contenedor =
    document.getElementById(
      "contenedor-ciudades"
    );

    this.detalle =
    document.getElementById(
      "detalle"
    );
  }

  // =======================
  // API
  // =======================

  async obtenerClima(
    lat,
    lon
  ) {

    const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    try {

      const respuesta =
      await fetch(url);

      const datos =
      await respuesta.json();

      return datos;

    } catch(error) {

      console.log(
        "Error API:",
        error
      );
      if (this.contenedor) {
        this.contenedor.innerHTML = `
    
        <div class="alert alert-danger text-center mt-4">
          ❌ Error al cargar el clima
        </div>
      `;
      }
    }
  }

  // =======================
  // ICONOS
  // =======================

  obtenerIcono(temp) {

    if (temp >= 25) {
      return "bi-sun";
    }

    if (temp >= 18) {
      return "bi-cloud-sun";
    }

    return "bi-cloud-rain";
  }

  // =======================
  // COLORES
  // =======================

  obtenerColor(temp) {

    if (temp >= 25) {
      return "card-clima--calor";
    }

    if (temp >= 18) {
      return "card-clima--templado";
    }

    return "card-clima--frio";
  }

  // =======================
  // ALERTAS
  // =======================

  generarAlerta(temp) {

    if (temp <= 10) {

      return `
      
        <div class="alert alert-info">

          ⚠ Clima frío

        </div>
      `;
    }

    if (temp >= 25) {

      return `
      
        <div class="alert alert-danger">

          ⚠ Mucho calor

        </div>
      `;
    }

    if (temp >= 20) {

      return `
      
        <div class="alert alert-warning">

          ⚠ Temperatura templada alta

        </div>
      `;
    }

    return `
    
      <div class="alert alert-success">

        ✅ Clima estable

      </div>
    `;
  }

  // =======================
  // ESTADISTICAS
  // =======================

  calcularEstadisticas(
    pronostico
  ) {

    let min =
    Math.min(
      ...pronostico.map(
        d => d.min
      )
    );

    let max =
    Math.max(
      ...pronostico.map(
        d => d.max
      )
    );

    let suma = 0;

    let soleados = 0;
    let lluviosos = 0;
    let frios = 0;

    pronostico.forEach(d => {

      suma +=
      (d.min + d.max) / 2;

      let promedioDia =
      (d.min + d.max) / 2;

      if (promedioDia >= 25) {

        soleados++;
      }

      else if (promedioDia <= 15) {

        lluviosos++;
      }

      else {

        frios++;
      }
    });

    let promedio =
    (
      suma / pronostico.length
    ).toFixed(1);

    return {

      min,
      max,
      promedio,

      soleados,
      lluviosos,
      frios
    };
  }

  // =======================
  // HOME
  // =======================

  async mostrarCiudades() {

    if (!this.contenedor) {
      return;
    }

    this.contenedor.innerHTML =
    "<h2 class='text-center'>Cargando clima...</h2>";

    let html = "";

    for (const ciudad of this.ciudades) {

      const clima =
      await this.obtenerClima(
        ciudad.lat,
        ciudad.lon
      );

      const temperatura =
      clima.current.temperature_2m;

      const humedad =
      clima.current.relative_humidity_2m;

      const viento =
      clima.current.wind_speed_10m;

      ciudad.tempActual =
      temperatura;

      ciudad.humedad =
      humedad;

      ciudad.viento =
      viento;

      ciudad.pronosticoSemanal =
      clima.daily.temperature_2m_max.map(
        (max, i) => {

          return {

            dia:
            "Día " + (i + 1),

            min:
            clima.daily.temperature_2m_min[i],

            max: max
          };
        }
      );

      html += `
      
        <div class="col-12 col-md-4 mb-3 d-flex">

          <div class="card-clima ${this.obtenerColor(temperatura)} p-3 text-center shadow-lg border-5 w-100">

            <img
              src="${ciudad.img}"
              class="card-clima__img img-fluid"
              alt="${ciudad.nombre}"
            >

            <h4 class="mt-3">
              ${ciudad.nombre}
            </h4>

            <p class="fs-4">

              <i class="bi ${this.obtenerIcono(temperatura)}"></i>

              ${temperatura}°C

            </p>

            <button
              class="btn btn-primary"
              onclick="app.verDetalle('${ciudad.nombre}')"
            >

              Ver detalle

            </button>

          </div>

        </div>
      `;
    }

    this.contenedor.innerHTML =
    html;

    localStorage.setItem(
      "ciudades",
      JSON.stringify(this.ciudades)
    );
  }

  // =======================
  // DETALLE
  // =======================

  verDetalle(nombre) {

    localStorage.setItem(
      "ciudad",
      nombre
    );

    window.location.href =
    "detalle.html";
  }

  // =======================
  // MOSTRAR DETALLE
  // =======================

  mostrarDetalle() {

    if (!this.detalle) {
      return;
    }

    const nombre =
    localStorage.getItem(
      "ciudad"
    );

    const ciudadesGuardadas =
    JSON.parse(
      localStorage.getItem(
        "ciudades"
      )
    );

    const ciudad =
    ciudadesGuardadas.find(
      c => c.nombre === nombre
    );

    const stats =
    this.calcularEstadisticas(
      ciudad.pronosticoSemanal
    );

    this.detalle.innerHTML = `

      <h2 class="mb-4">
        ${ciudad.nombre}
      </h2>

      <img
        src="${ciudad.img}"
        class="img-fluid rounded mb-4"
      >

      <p>
        <i class="bi bi-thermometer"></i>

        Temperatura:
        ${ciudad.tempActual}°C
      </p>

      <p>
        <i class="bi bi-droplet"></i>

        Humedad:
        ${ciudad.humedad}%
      </p>

      <p>
        <i class="bi bi-wind"></i>

        Viento:
        ${ciudad.viento} km/h
      </p>

      <hr>

      <h4>
        Pronóstico semanal
      </h4>

      <ul>

        ${ciudad.pronosticoSemanal.map(
          d => `

          <li>

            ${d.dia}:
            ${d.min}°C /
            ${d.max}°C

          </li>

        `
        ).join("")}

      </ul>

      <hr>

      <h4>
        Estadísticas
      </h4>

      <p>
        Temperatura mínima:
        ${stats.min}°C
      </p>

      <p>
        Temperatura máxima:
        ${stats.max}°C
      </p>

      <p>
        Temperatura promedio:
        ${stats.promedio}°C
      </p>

      <p>
        Días soleados:
        ${stats.soleados}
      </p>

      <p>
        Días lluviosos:
        ${stats.lluviosos}
      </p>

      <p>
        Días fríos:
        ${stats.frios}
      </p>

      <hr>

      <h4>
        Alertas de clima
      </h4>

      ${this.generarAlerta(
        ciudad.tempActual
      )}
    `;
  }
}

// =======================
// INSTANCIA APP
// =======================

const app =
new WeatherApp();

// =======================
// EJECUCION
// =======================

app.mostrarCiudades();

app.mostrarDetalle();