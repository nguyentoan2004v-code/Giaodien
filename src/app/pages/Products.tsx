import { useState, useMemo } from "react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import { motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router";

export const Products = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedColor, setSelectedColor] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [showFilters, setShowFilters] = useState(false);

  const categories = ["Tất cả", "Hoa sinh nhật", "Hoa cưới", "Hoa khai trương", "Hoa tình yêu", "Hoa tươi"];
  const colors = ["Tất cả", "Hồng", "Đỏ", "Trắng", "Vàng", "Tím lavender", "Đa sắc màu"];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = !selectedCategory || selectedCategory === "Tất cả" || product.category === selectedCategory;
      const colorMatch = !selectedColor || selectedColor === "Tất cả" || product.colors?.includes(selectedColor);
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return categoryMatch && colorMatch && priceMatch;
    });
  }, [selectedCategory, selectedColor, priceRange]);

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedColor("");
    setPriceRange([0, 1000000]);
  };

  const hasActiveFilters = selectedCategory || selectedColor || priceRange[0] > 0 || priceRange[1] < 1000000;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">Sản Phẩm</h1>
          <p className="text-muted-foreground">
            Khám phá bộ sưu tập hoa tươi đa dạng của chúng tôi
          </p>
        </motion.div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-full hover:bg-accent transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Bộ lọc</span>
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${
              showFilters ? "block" : "hidden"
            } lg:block w-full lg:w-64 flex-shrink-0`}
          >
            <div className="bg-white rounded-3xl p-6 border border-border sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3>Bộ lọc</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-primary hover:underline"
                  >
                    Xóa tất cả
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm">Danh mục</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category || (!selectedCategory && category === "Tất cả")}
                        onChange={() => setSelectedCategory(category === "Tất cả" ? "" : category)}
                        className="w-4 h-4 text-primary accent-primary"
                      />
                      <span className="text-sm group-hover:text-primary transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm">Màu sắc</h4>
                <div className="space-y-2">
                  {colors.map((color) => (
                    <label
                      key={color}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="color"
                        checked={selectedColor === color || (!selectedColor && color === "Tất cả")}
                        onChange={() => setSelectedColor(color === "Tất cả" ? "" : color)}
                        className="w-4 h-4 text-primary accent-primary"
                      />
                      <span className="text-sm group-hover:text-primary transition-colors">
                        {color}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="mb-3 text-sm">Khoảng giá</h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="1000000"
                    step="50000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full accent-primary"
                  />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>0đ</span>
                    <span>{priceRange[1].toLocaleString("vi-VN")}đ</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Hiển thị {filteredProducts.length} sản phẩm
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <X className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="mb-2">Không tìm thấy sản phẩm</h3>
                <p className="text-muted-foreground mb-6">
                  Vui lòng thử điều chỉnh bộ lọc của bạn
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-colors"
                >
                  Xóa bộ lọc
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
