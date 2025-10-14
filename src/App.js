import React, { useState } from "react";
import "./App.css";

function App() {
  const [view, setView] = useState("inicio");
  const [user, setUser] = useState(null); // usuario logueado
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Datos temporales de login / registro
  const [loginData, setLoginData] = useState({ usuario: "", password: "" });
  const [registerData, setRegisterData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    password: "",
  });

  // Simula un login
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.usuario && loginData.password) {
      setUser({ nombre: loginData.usuario });
      setShowLogin(false);
      setView("inicio");
    } else {
      alert("Por favor ingresa usuario y contraseña");
    }
  };

  // Simula un registro
  const handleRegister = (e) => {
    e.preventDefault();
    if (
      registerData.nombre &&
      registerData.correo &&
      registerData.telefono &&
      registerData.password
    ) {
      alert("✅ Registro exitoso. Ahora puedes iniciar sesión.");
      setShowRegister(false);
      setShowLogin(true);
    } else {
      alert("Llena todos los campos para registrarte");
    }
  };

  const cerrarSesion = () => {
    setUser(null);
    setView("inicio");
  };

  const renderView = () => {
    switch (view) {
      case "inicio":
        return (
          <div className="inicio">
            <h2>Bienvenido a <span className="brand">AndinaCrew</span></h2>
            <p>
              La tienda urbana donde el estilo se encuentra con la actitud.  
              Descubre nuestras prendas más recientes y luce como un verdadero street king 👑.
            </p>
            {!user && (
              <div className="auth-buttons">
                <button onClick={() => setShowLogin(true)}>Iniciar Sesión</button>
                <button onClick={() => setShowRegister(true)}>Registrarse</button>
              </div>
            )}
            {user && <p>👋 Hola, {user.nombre}</p>}
          </div>
        );

      case "productos":
        return (
          <div>
            <h2>Catálogo de Productos</h2>
            <div className="product-grid">

              <article className="card">
                <img
                  src="https://beisbolmania.mx/cdn/shop/products/GorraBeisbolSoftbolNewEraLADodgers59FiftyAzulBlanco_0000_Capa12_2000x.jpg?v=1678388130"
                  alt="Gorra Azul"
                />
                <div className="product-title">Gorra Azul</div>
                <div className="price">$299 MXN</div>
              </article>

              <article className="card">
                <img
                  src="https://http2.mlstatic.com/D_NQ_NP_820766-MLM73968181089_012024-O-sudadera-hombre-negra-con-capucha-basica.webp"
                  alt="Sudadera Negra"
                />
                <div className="product-title">Sudadera Negra</div>
                <div className="price">$499 MXN</div>
              </article>

              <article className="card">
                <img
                  src="https://http2.mlstatic.com/D_NQ_NP_977895-MLM70860039204_082023-O-playera-blanca-100-algodon-peinado-suave-premium-basicos.webp"
                  alt="Playera Blanca"
                />
                <div className="product-title">Playera Blanca</div>
                <div className="price">$249 MXN</div>
              </article>

              <article className="card">
                <img
                  src="https://www.tresreyes.com.mx/cdn/shop/files/A017238-01_682249e2-fcc8-46b3-8722-7729eacf655c.jpg?v=1706309798"
                  alt="Tenis Blancos"
                />
                <div className="product-title">Tenis Blancos</div>
                <div className="price">$1,499 MXN</div>
              </article>
            </div>
          </div>
        );

      case "detalle":
        return (
          <div className="detalle">
            <h2>Detalle del Producto</h2>
            <img
              src="https://beisbolmania.mx/cdn/shop/products/GorraBeisbolSoftbolNewEraLADodgers59FiftyAzulBlanco_0000_Capa12_2000x.jpg?v=1678388130"
              alt="Gorra Azul"
            />
            <p>Gorra New Era original, 100% algodón. Ideal para el flow urbano 🧢.</p>
          </div>
        );

      case "carrito":
        return (
          <div className="carrito">
            <h2>Tu Carrito</h2>
            <ul>
              <li>Gorra Azul — $299</li>
              <li>Sudadera Negra — $499</li>
              <li>Playera Blanca — $249</li>
            </ul>
            <h3>Total: $1,047 MXN</h3>
            <button className="checkout-btn" onClick={() => setView("checkout")}>
              Ir a Pagar
            </button>
          </div>
        );

      case "checkout":
        return (
          <div className="checkout">
            <h2>Finalizar Compra</h2>
            <ul>
              <li>✔ Dirección: Av. Revolución #123</li>
              <li>✔ Método de pago: Tarjeta / Efectivo</li>
              <li>✔ Envío gratis a todo México 🇲🇽</li>
            </ul>
            <button className="confirm-btn">Confirmar Pedido</button>
          </div>
        );

      case "nosotros":
        return (
          <div className="nosotros">
            <h2>Sobre Nosotros</h2>
            <p>AndinaCrew es más que una marca — es una cultura. Inspirada en las calles y la moda urbana.</p>
            <ul>
              <li><a href="#">🔗 Próximos lanzamientos</a></li>
              <li><a href="#">🔗 Colaboraciones exclusivas</a></li>
            </ul>
          </div>
        );

      case "contacto":
        return (
          <div className="contacto">
            <h2>Contáctanos</h2>
            <p><strong>Marca:</strong> AndinaCrew</p>
            <p><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></p>
            <p><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></p>
            <p><strong>Teléfono:</strong> +52 55 1234 5678</p>
          </div>
        );

      case "perfil":
        return (
          <div className="perfil">
            <h2>Perfil del Usuario</h2>
            <ul>
              <li>Nombre: {user?.nombre || "Usuario no registrado"}</li>
              <li>Correo: usuario@correo.com</li>
              <li>Dirección: Av. Revolución #123</li>
            </ul>
          </div>
        );

      default:
        return <h2>Vista no encontrada</h2>;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="top-bar">
          <h1>🧢 AndinaCrew 🧢</h1>

          <div className="user-controls">
            {user ? (
              <>
                <span>👋 {user.nombre}</span>
                <button onClick={cerrarSesion}>Cerrar Sesión</button>
              </>
            ) : (
              <>
                <button onClick={() => setShowLogin(true)}>Iniciar Sesión</button>
                <button onClick={() => setShowRegister(true)}>Registrarse</button>
              </>
            )}
          </div>
        </div>

        <nav>
          <button onClick={() => setView("inicio")}>Inicio</button>
          <button onClick={() => setView("productos")}>Productos</button>
          <button onClick={() => setView("detalle")}>Detalle</button>
          <button onClick={() => setView("carrito")}>Carrito</button>
          <button onClick={() => setView("checkout")}>Checkout</button>
          <button onClick={() => setView("nosotros")}>Nosotros</button>
          <button onClick={() => setView("contacto")}>Contacto</button>
          <button onClick={() => setView("perfil")}>Perfil</button>
        </nav>
      </header>

      <main className="App-content">{renderView()}</main>

      {/* === Modal Login === */}
      {showLogin && (
        <div className="modal">
          <div className="modal-content">
            <h3>Iniciar Sesión</h3>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Usuario"
                value={loginData.usuario}
                onChange={(e) => setLoginData({ ...loginData, usuario: e.target.value })}
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              />
              <button type="submit">Entrar</button>
            </form>
            <button className="close-btn" onClick={() => setShowLogin(false)}>Cerrar</button>
          </div>
        </div>
      )}

      {/* === Modal Registro === */}
      {showRegister && (
        <div className="modal">
          <div className="modal-content">
            <h3>Registrarse</h3>
            <form onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Nombre"
                value={registerData.nombre}
                onChange={(e) => setRegisterData({ ...registerData, nombre: e.target.value })}
              />
              <input
                type="email"
                placeholder="Correo electrónico"
                value={registerData.correo}
                onChange={(e) => setRegisterData({ ...registerData, correo: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Número de teléfono"
                value={registerData.telefono}
                onChange={(e) => setRegisterData({ ...registerData, telefono: e.target.value })}
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              />
              <button type="submit">Crear cuenta</button>
            </form>
            <button className="close-btn" onClick={() => setShowRegister(false)}>Cerrar</button>
          </div>
        </div>
      )}

      <footer>
        <p>© 2025 AndinaCrew - Tienda urbana</p>
      </footer>
    </div>
  );
}

export default App;
