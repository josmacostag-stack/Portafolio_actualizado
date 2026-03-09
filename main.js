import './styles/style.less'

const app = document.getElementById('app')

app.innerHTML = `

<header class="header">
  <h1>JOSE MANUEL ACOSTA</h1>
  <p>Desarrollador Web | Ingeniería en Ciencias de la Computación</p>
</header>

<main class="container">

<section class="perfil">
  <div class="bio">
    <h2>Biografía</h2>
    <p>
      Soy estudiante de Ingeniería en Ciencias de la Computación con interés en el desarrollo web.
      Me especializo en crear sitios web modernos y responsivos utilizando HTML, CSS y JavaScript.
    </p>
  </div>
</section>

<section class="proyectos">
  <h2>Proyectos</h2>
  <div class="card-holder">

    <div class="card">
      <div class="card-title">Ferretería</div>
      <div class="card-body">Diseño web corporativo para negocio local.</div>
      <div class="card-footer"><button>Ver proyecto</button></div>
    </div>

    <div class="card">
      <div class="card-title">Sistema de Novedades</div>
      <div class="card-body">Interfaz dinámica adaptable para gestión de novedades.</div>
      <div class="card-footer"><button>Ver proyecto</button></div>
    </div>

    <div class="card">
      <div class="card-title">Formulario Interactivo</div>
      <div class="card-body">Formulario optimizado para todos los dispositivos.</div>
      <div class="card-footer"><button>Ver proyecto</button></div>
    </div>

  </div>
</section>

<section class="contacto">
  <h2>Contacto</h2>
  <p><strong>Email:</strong> josemanuelacostagarcia7@gmail.com</p>
  <p><strong>GitHub:</strong> josmacostag-stack.github.io</p>

  <div class="form-section">
    <form id="formContacto">
      <input type="text" placeholder="Nombre" required>
      <input type="email" placeholder="Correo" required>
      <textarea placeholder="Mensaje" required></textarea>
      <button type="submit">Enviar</button>
      <p id="mensajeExito">Mensaje enviado correctamente</p>
    </form>
  </div>
</section>

</main>

<footer>
<p>© 2026 - JOSE ACOSTA</p>
</footer>
`

const form = document.getElementById("formContacto")
if(form){
  form.addEventListener("submit", e=>{
    e.preventDefault()
    const mensaje = document.getElementById("mensajeExito")
    mensaje.style.display = "block"
    form.reset()
    setTimeout(()=>{ mensaje.style.display="none" },3000)
  })
}