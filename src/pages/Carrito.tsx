import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/button";
import { Trash2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Carrito() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleFinish = () => {
    if (cart.length === 0) {
      return alert("Tu carrito está vacío");
    }

    alert("🎉 Compra realizada con éxito!");
    clearCart();
    navigate("/inicio");
  };

  return (
    <div className="max-w-3xl mx-auto mt-24 px-4">

      {/* BOTÓN REGRESAR */}
      <Button
        variant="outline"
        className="flex items-center gap-2 mb-6"
        onClick={() => navigate("/inicio")}
      >
        <ArrowLeft className="w-5 h-5" />
        Regresar
      </Button>

      <h1 className="text-3xl font-bold mb-6">🛒 Tu Carrito</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-lg">Tu carrito está vacío.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-white"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-green-600 font-bold">
                    ${item.price.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* ELIMINAR */}
              <Button
                variant="destructive"
                onClick={() => removeFromCart(index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}

          {/* TOTAL */}
          <div className="p-4 border rounded-lg shadow-md bg-white mt-6">
            <h2 className="text-xl font-semibold">Total:  
              <span className="text-green-600 font-bold ml-2">
                ${total.toLocaleString()}
              </span>
            </h2>
          </div>

          <div className="flex justify-between mt-6">

            {/* VACIAR CARRITO */}
            <Button
              variant="destructive"
              onClick={clearCart}
            >
              Vaciar Carrito
            </Button>

            {/* FINALIZAR COMPRA */}
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={handleFinish}
            >
              Finalizar Compra
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
