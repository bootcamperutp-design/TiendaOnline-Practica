
import { BrowserRouter, Routes, Route } from "react-router-dom";

import TiendaLayout from "./layouts/TiendaLayout";
import AdminLayout from "./layouts/AdminLayout";

import Inicio from "./pages/tienda/Inicio";
import Catalogo from "./pages/tienda/Catalogo";
import Carrito from "./pages/tienda/Carrito";
import DetalleProducto from "./pages/tienda/DetalleProducto";
import Login from "./pages/tienda/Login";
import Registro from "./pages/tienda/Registro";
import Checkout from "./pages/tienda/Checkout";
import ConfirmacionPedido from "./pages/tienda/ConfirmacionPedido";

import MiCuenta from "./pages/cliente/MiCuenta";
import MisDatos from "./pages/cliente/MisDatos";
import MisPedidos from "./pages/cliente/MisPedidos";
import DetallePedido from "./pages/cliente/DetallePedido";

import DashboardAdmin from "./pages/admin/DashboardAdmin";
import AdminProductos from "./pages/admin/AdminProductos";
import NuevoProducto from "./pages/admin/NuevoProducto";
import EditarProducto from "./pages/admin/EditarProducto";

import AdminCategorias from "./pages/admin/AdminCategorias";
import NuevaCategoria from "./pages/admin/NuevaCategoria";
import EditarCategoria from "./pages/admin/EditarCategoria";

import AdminPedidos from "./pages/admin/AdminPedidos";
import AdminDetallePedido from "./pages/admin/AdminDetallePedido";

import AdminUsuarios from "./pages/admin/AdminUsuarios";


import RutaPrivada from "./components/rutas/RutaPrivada";

import { CarritoProvider } from "./context/CarritoContext";
import { AuthProvider } from "./context/AuthContext";


function App() {

    return (
        <BrowserRouter>

            <AuthProvider>

                <CarritoProvider>

                    <Routes>

                        {/* ================================= */}
                        {/* RUTAS DE LA TIENDA */}
                        {/* ================================= */}

                        <Route element={<TiendaLayout />}>

                            {/* RUTAS PUBLICAS */}

                            <Route path="/" element={<Inicio />} />
                            <Route path="/productos" element={<Catalogo />} />
                            <Route path="/carrito" element={<Carrito />} />
                            <Route path="/productos/:idProductos" element={<DetalleProducto />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/registro" element={<Registro />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/confirmacion-pedido" element={<ConfirmacionPedido />} />


                            {/* RUTAS PRIVADAS DEL CLIENTE */}

                            <Route element={<RutaPrivada rolRequerido="cliente" />}>

                                <Route path="/cliente/mi-cuenta" element={<MiCuenta />} />
                                <Route path="/cliente/mis-datos" element={<MisDatos />} />
                                <Route path="/cliente/mis-pedidos" element={<MisPedidos />} />
                                <Route path="/cliente/mis-pedidos/:idPedidos" element={<DetallePedido />} />

                            </Route>

                        </Route>


                        {/* ================================= */}
                        {/* RUTAS PRIVADAS DEL ADMINISTRADOR */}
                        {/* ================================= */}

                        <Route element={<RutaPrivada rolRequerido="admin" />}>

                            <Route element={<AdminLayout />}>

                                <Route path="/admin/dashboard" element={<DashboardAdmin />} />
                                <Route path="/admin/productos" element={<AdminProductos />} />
                                <Route path="/admin/productos/nuevo" element={<NuevoProducto />} />
                                <Route path="/admin/productos/editar/:idProductos" element={<EditarProducto /> } />
                                <Route path="/admin/categorias" element={<AdminCategorias />} />
                                <Route path="/admin/categorias/nueva" element={<NuevaCategoria />}/>
                                <Route path="/admin/categorias/editar/:idCategorias" element={<EditarCategoria />}/>
                                <Route path="/admin/pedidos" element={<AdminPedidos />} />
                                <Route path="/admin/pedidos/:idPedidos" element={<AdminDetallePedido />}/>
                                <Route path="/admin/usuarios" element={<AdminUsuarios />}/>

                             

                            

                            </Route>

                        </Route>

                    </Routes>

                </CarritoProvider>

            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;

