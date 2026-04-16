import { Product } from "../types/product";
import { ShoppingCart, Heart } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [isLiked, setIsLiked] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    toast.success(isLiked ? "Đã bỏ yêu thích" : "Đã thêm vào yêu thích");
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-border transition-all duration-300"
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Overlay buttons */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute top-4 right-4 flex gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleLike}
                className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                  isLiked
                    ? "bg-red-500 text-white"
                    : "bg-white/90 text-foreground hover:bg-white"
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              </motion.button>
            </div>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="absolute bottom-4 left-4 right-4 bg-primary text-white py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Thêm vào giỏ</span>
            </motion.button>
          </div>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs rounded-full text-foreground">
              {product.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg text-primary">
              {formatPrice(product.price)}
            </span>
            {product.inStock ? (
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Còn hàng
              </span>
            ) : (
              <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">
                Hết hàng
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
