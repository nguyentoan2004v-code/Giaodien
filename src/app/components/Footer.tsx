import { Flower2, MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from "lucide-react";
import { Link } from "react-router";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-pink-50 to-green-50 border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-primary to-pink-300 p-2 rounded-2xl">
                <Flower2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-primary to-pink-400 bg-clip-text text-transparent">
                FlowerShop
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Mang vẻ đẹp và hương thơm của hoa tươi đến mọi ngóc ngách cuộc sống
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white hover:bg-primary hover:text-white transition-colors duration-200 border border-border"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white hover:bg-primary hover:text-white transition-colors duration-200 border border-border"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://zalo.me"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white hover:bg-primary hover:text-white transition-colors duration-200 border border-border"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4">Danh mục</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=Hoa sinh nhật" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Hoa sinh nhật
                </Link>
              </li>
              <li>
                <Link to="/products?category=Hoa cưới" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Hoa cưới
                </Link>
              </li>
              <li>
                <Link to="/products?category=Hoa khai trương" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Hoa khai trương
                </Link>
              </li>
              <li>
                <Link to="/products?category=Hoa tình yêu" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Hoa tình yêu
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-primary" />
                <span>123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                <a href="tel:0901234567" className="hover:text-primary transition-colors">
                  0901 234 567
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                <a href="mailto:info@flowershop.vn" className="hover:text-primary transition-colors">
                  info@flowershop.vn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 FlowerShop. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  );
};
