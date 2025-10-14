//Dandole vida al menú hamburguesa.
const menuhamburgesaContenedor = document.getElementById("mainNav");
const boton = document.getElementById('menuToggle');


boton.addEventListener('click', () =>{
    menuhamburgesaContenedor.classList.toggle('active')
})



//Creando productos ficticios.

const productos = [
  {
    id: 1,
    nombre: "Laptop HP Pavilion",
    precio: 899,
    categoria: "computadoras",
    imagen: "https://m.media-amazon.com/images/I/616Rg6u7zoL.jpg",
    descripcion: "16GB RAM, SSD 512GB, Intel i7"
  },
  {
    id: 2,
    nombre: "iPhone 15",
    precio: 999,
    categoria: "celulares",
    imagen: "https://m.media-amazon.com/images/I/71d7rfSl0wL.jpg",
    descripcion: "Pantalla Super Retina XDR, 128GB"
  },
  {
    id: 3,
    nombre: "Samsung Galaxy Tab S8",
    precio: 649,
    categoria: "celulares",
    imagen: "https://m.media-amazon.com/images/I/81TKEzQitnL.jpg",
    descripcion: "Pantalla AMOLED de 11'', S Pen incluido"
  },
  {
    id:4,
    nombre:"Auriculares Hyperx Cloud",
    precio:66,
    categoria:"accesorios",
    imagen:"https://row.hyperx.com/cdn/shop/products/hyperx_cloud_flight_s_01_main.jpg?v=1662449692&width=1445",
    descripcion:"Compatibilidad PC PS4/PS5, Microfono incluido."
  },
  {
    id:5,
    nombre:"Apple MacBook Pro 13",
    precio:"1200",
    categoria:"computadoras",
    descripcion:"8GB RAM, SSD 512GB, Apple M2",
    imagen:"https://mobidoc.com.ar/wp-content/uploads/2022/08/Macbook-pro-13.jpeg"
  },
  {
    id:6,
    nombre:"Mouse Logitech G502",
    precio:"40",
    categoria:"accesorios",
    descripcion:"Conexion USB, 25600 DPI",
    imagen:"https://media.falabella.com/tottusPE/42005452_1/w=800,h=800,fit=pad"
  },
  {
    id:7,
    nombre:"Mouse Logitech G305",
    precio:"30",
    categoria:"accesorios",
    imagen:"https://m.media-amazon.com/images/I/51z74wV2iHL._UF894,1000_QL80_.jpg",
    descripcion:"Conexion Inalambrica, 12000 DPI"
  },
  {
    id:8,
    nombre:"Notebook Enova 15.6",
    precio:500,
    categoria:"computadoras",
    imagen:"https://res.cloudinary.com/phinx-lab/image/upload/Products/NE14I311-08240W11H/main",
    descripcion:"8GB RAM, AMD Ryzen 3 3200U, SSD 240GB"
  },
  {
    id:9,
    nombre:"Xiaomi Redmi Note 14 Pro",
    precio:"399",
    categoria:"celulares",
    imagen:"https://m.media-amazon.com/images/I/51JA46RjlpL.jpg",
    descripcion:"8GB RAM, Pantalla AMOLED de 6.67\""
  },
];

//Renderizando Productos en la pagina.

const renderizarProductos = () =>{
const contenedor = document.getElementById('productsGrid');
contenedor.innerHTML = productos.map(producto => `
<div class="producto">

      <div class="producto-card"> 
      <img class="producto-imagen" src="${producto.imagen}" alt="${producto.nombre}">
      <h2 class="producto-nombre">${producto.nombre}</h2>
      <h3 class="producto-descripcion">${producto.descripcion}</h3>
      <p class="producto-precio">$${producto.precio}</p>
      <button class="add-to-cart" onclick="agregarAlCarrito(${producto.id})">Añadir al carrito</button>
      </div>
      
      
    </div>

`).join('');
}

document.addEventListener('DOMContentLoaded', renderizarProductos);


//Dandole vida al carrito(ABRIR).

const abrirCarrito = document.getElementById('cartOverlay');
const cartButton = document.getElementById('cartButton');

cartButton.addEventListener('click', () => {
abrirCarrito.classList.add('active')
})

//Cerrar carrito.

const botonCerrarCarrito = document.getElementById('closeCart');

botonCerrarCarrito.addEventListener('click', () => {
abrirCarrito.classList.toggle('active')
})


//Guardar Items en el carrito.
contadorCarrito = document.getElementById('cartCount')
let carrito = [];
//aca modifique el contador del span.
const actualizarContadorCarrito = () => {
  const contador = document.getElementById('cartCount'); 
  const totalItems = carrito.reduce((total, producto) => total + producto.cantidad, 0);
  contador.textContent = totalItems;
};
//segui con la funcion.
const agregarAlCarrito = (idProducto) =>{
const producto = productos.find (p => p.id === idProducto);

const existeEnCarrito = carrito.find(param => param.id === idProducto);

if(existeEnCarrito){
existeEnCarrito.cantidad += 1;

} else {
  carrito.push({...producto, cantidad: 1})
}

Swal.fire('¡Agregado!', 'Producto añadido al carrito', 'success');

guardarCarrito();
renderizarCarrito();
sumarTotal();
actualizarContadorCarrito();
}

//Renderizar Items en el carrito.

const renderizarCarrito = () =>{
const carritoItems = document.getElementById('cartItems')

//condicion
if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="empty-cart-message">Tu carrito está vacío</p>';
        document.getElementById('cartTotal').textContent = '0';
        return;
    }

    carritoItems.innerHTML = carrito.map(producto => `
        <div class="cart-item">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="cart-item-info">
                <h3>${producto.nombre}</h3>
                <p>$${producto.precio} c/u</p>
                <div class="quantity-controls">
                    <button onclick="modificarCantidad(${producto.id}, -1)">-</button>
                    <span>${producto.cantidad}</span>
                    <button onclick="modificarCantidad(${producto.id}, 1)">+</button>
                </div>
                <p>Subtotal: $${producto.precio * producto.cantidad}</p>
                <button class="remove-item" onclick="eliminarDelCarrito(${producto.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

}

//Sumar el total.

const sumarTotal = () => {
  const total = carrito.reduce((sum, item) => sum + (item.cantidad * item.precio),0);
  document.getElementById('cartTotal').innerHTML = total.toFixed(2);
};

//Borrar items del carro.

const botonEliminar = document.getElementById('remove-item');

const eliminarDelCarrito = (id) => {
abrirCarrito.classList.toggle('active')

 Swal.fire({
    title: '¿Desea eliminar este producto?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
    carrito = carrito.filter (item => item.id !== id )
    guardarCarrito();
    renderizarCarrito();
    sumarTotal();
    actualizarContadorCarrito();
      Swal.fire('¡Eliminado!', 'Producto eliminado :)');
    }
  });
  
}

//Modificar valor de suma o resta en carrito.

const modificarCantidad = (id, cambio) => {
  const item = carrito.find (item => item.id ===id);
  if (item) {
    item.cantidad += cambio;
    if (item.cantidad <= 0) eliminarDelCarrito(id);
    else 
    guardarCarrito();
    renderizarCarrito();
    sumarTotal();
    actualizarContadorCarrito();
  }
};

//Guardar en localStorage

const guardarCarrito = () =>{
  const carritoString = JSON.stringify(carrito)
  localStorage.setItem('carritoTech', carritoString)
}

//Cargar carrito.

const cargarCarrito = () =>{
  const recuperarCarrito = localStorage.getItem('carritoTech')
  if (recuperarCarrito) {
    carrito = JSON.parse(recuperarCarrito);
    sumarTotal();
  }
}

//Filtro de productos.

const botonesFiltro = document.querySelectorAll('.filtros-btn');

botonesFiltro.forEach(boton => {


  //switchear estilo active
  boton.addEventListener('click', () => {

  botonesFiltro.forEach(btn => {
    btn.classList.remove('active');
  });
   boton.classList.add('active');


//guardar categoria.
  const categoriaSeleccionada = boton.dataset.categoria;
//guardar producto.
  let productoFiltrados;
  
//condiciones
  if (categoriaSeleccionada === 'todos') {
    productoFiltrados = productos
  } else {
    productoFiltrados = productos.filter (producto =>
      producto.categoria === categoriaSeleccionada);
      
  }  
//renderizacion de producto
  const renderizarProductos = (listaProductos) => {
  const contenedor = document.getElementById('productsGrid');
  
  if (listaProductos.length === 0) {
    contenedor.innerHTML = '<p class="no-products">No hay productos en esta categoría</p>';
  } else {
    contenedor.innerHTML = listaProductos.map(producto => `
      <div class="producto">
        <div class="producto-card"> 
      <img class="producto-imagen" src="${producto.imagen}" alt="${producto.nombre}">
      <h2 class="producto-nombre">${producto.nombre}</h2>
      <h3 class="producto-descripcion">${producto.descripcion}</h3>
      <p class="producto-precio">$${producto.precio}</p>
      <button class="add-to-cart" onclick="agregarAlCarrito(${producto.id})">Añadir al carrito</button>
      </div>
      </div>
    `).join('');
  }
};
  renderizarProductos(productoFiltrados);

  });
  
});

//formulario

const inicializarFormularioContacto = () => {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', manejarEnvioFormulario); 
};


const manejarEnvioFormulario = (e) => {
    e.preventDefault();
    let isValid = true;

    // validar nombre
    const nameInput = document.getElementById('name');
    if (!nameInput.value.trim()) {
        document.getElementById('nameError').textContent = 'El nombre es obligatorio';
        isValid = false;
    }

    // validar email
    const emailInput = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        document.getElementById('emailError').textContent = 'El email es obligatorio';
        isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
        document.getElementById('emailError').textContent = 'Ingresa un email válido';
        isValid = false;
    }

    // validar mensaje
    const messageInput = document.getElementById('message');
    if (!messageInput.value.trim()) {
        document.getElementById('messageError').textContent = 'El mensaje es obligatorio';
        isValid = false;
    }


    if (isValid) {
        Swal.fire({
            icon: 'success',
            title: '¡Mensaje enviado!',
            text: 'Te contactaremos pronto',
            confirmButtonColor: '#007bff'
        });
        e.target.reset(); 
        

        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
    }
};
























//Cargar al inicio todo.

document.addEventListener('DOMContentLoaded', () => {
  cargarCarrito();
  renderizarCarrito();
  sumarTotal();
  renderizarProductos(productos);
  actualizarContadorCarrito();
  inicializarFormularioContacto();
});
