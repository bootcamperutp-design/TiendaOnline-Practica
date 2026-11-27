
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const CarritoContext = createContext();

export function CarritoProvider({ children }) {

    const [carrito, setCarrito] = useState(() => {
        try {
            const guardado = localStorage.getItem("carrito");

            return guardado ? JSON.parse(guardado) : [];
        } catch {
            return [];
        }
    });

    // Guardar el carrito cuando cambia
    useEffect(() => {
        localStorage.setItem(
            "carrito",
            JSON.stringify(carrito)
        );
    }, [carrito]);

    // Agregar un producto
    function agregarAlCarrito(producto, cantidad = 1) {
        const id = Number(producto.idProductos);
        const cantidadAgregar = Number(cantidad);
        const stock = Number(producto.Stock);

        if (
            !Number.isInteger(id) ||
            !Number.isInteger(cantidadAgregar) ||
            cantidadAgregar < 1 ||
            !Number.isFinite(stock) ||
            stock < 1
        ) {
            return false;
        }

        setCarrito((actual) => {
            const existente = actual.find(
                (item) => item.idProductos === id
            );

            if (existente) {
                return actual.map((item) =>
                    item.idProductos === id
                        ? {
                            ...item,
                            cantidad: Math.min(
                                item.cantidad + cantidadAgregar,
                                stock
                            )
                        }
                        : item
                );
            }

            return [
                ...actual,
                {
                    idProductos: id,
                    Nombre: producto.Nombre,
                    Precio: Number(producto.Precio),
                    Imagen: producto.Imagen,
                    Stock: stock,
                    cantidad: Math.min(cantidadAgregar, stock)
                }
            ];
        });

        return true;
    }

    // Cambiar la cantidad de un producto
    function cambiarCantidad(idProductos, cantidad) {
        const id = Number(idProductos);
        const nuevaCantidad = Number(cantidad);

        if (
            !Number.isInteger(nuevaCantidad) ||
            nuevaCantidad < 1
        ) {
            return;
        }

        setCarrito((actual) =>
            actual.map((item) =>
                item.idProductos === id
                    ? {
                        ...item,
                        cantidad: Math.min(
                            nuevaCantidad,
                            item.Stock
                        )
                    }
                    : item
            )
        );
    }

    // Eliminar un producto
    function eliminarDelCarrito(idProductos) {
        setCarrito((actual) =>
            actual.filter(
                (item) =>
                    item.idProductos !== Number(idProductos)
            )
        );
    }

    // Vaciar el carrito
    function vaciarCarrito() {
        setCarrito([]);
    }

    // Calcular el stock disponible para la compra actual
    function obtenerStockDisponible(producto) {
        const id = Number(producto.idProductos);
        const stockOriginal = Number(producto.Stock);

        if (
            !Number.isInteger(id) ||
            !Number.isFinite(stockOriginal) ||
            stockOriginal < 0
        ) {
            return 0;
        }

        const itemCarrito = carrito.find(
            (item) => item.idProductos === id
        );

        const cantidadEnCarrito = itemCarrito
            ? itemCarrito.cantidad
            : 0;

        return Math.max(
            0,
            stockOriginal - cantidadEnCarrito
        );
    }



    // Calcular el total de unidades
    const cantidadTotal = carrito.reduce(
        (total, item) => total + item.cantidad,
        0
    );

    // Calcular el importe total
    const total = carrito.reduce(
        (suma, item) =>
            suma + item.Precio * item.cantidad,
        0
    );

    return (
        <CarritoContext.Provider
            value={{
                carrito,
                agregarAlCarrito,
                cambiarCantidad,
                eliminarDelCarrito,
                vaciarCarrito,
                obtenerStockDisponible,
                cantidadTotal,
                total
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
}

export function useCarrito() {
    return useContext(CarritoContext);
}
