import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { formatPrice, getRatingStars, truncateText, cn } from '../utils';
import { PLACEHOLDER_IMAGES } from '../utils/placeholder';
import toast from 'react-hot-toast';

interface Product {
  _id: string;
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const { addToCart, state } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = async () => {
    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }

    setIsAdding(true);
    try {
      await addToCart(product._id, 1);
    } catch (error) {
      // Error is handled in the context
    } finally {
      setIsAdding(false);
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(product);
    }
  };

  const isInCart = state.cart.items.some(item => item.productId._id === product._id);

  return (
    <div className="card group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={product.image || PLACEHOLDER_IMAGES.product}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMAGES.product;
          }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
            <button
              onClick={handleViewDetails}
              className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={handleWishlist}
              className={cn(
                "p-2 rounded-full transition-colors duration-200",
                isWishlisted 
                  ? "bg-red-500 text-white hover:bg-red-600" 
                  : "bg-white text-gray-800 hover:bg-gray-100"
              )}
              title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            >
              <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
            </button>
          </div>
        </div>

        {/* Stock Badge */}
        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Out of Stock
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium capitalize">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex text-yellow-400">
            {getRatingStars(product.rating.rate)}
          </div>
          <span className="text-sm text-gray-500">
            ({product.rating.count})
          </span>
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {truncateText(product.name, 50)}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {truncateText(product.description, 80)}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-gray-500">
            {product.stock} in stock
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding || product.stock === 0 || isInCart}
          className={cn(
            "w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-all duration-200",
            isInCart
              ? "bg-green-100 text-green-800 cursor-not-allowed"
              : product.stock === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "btn-primary hover:shadow-md"
          )}
        >
          {isAdding ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Adding...</span>
            </>
          ) : isInCart ? (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>In Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
