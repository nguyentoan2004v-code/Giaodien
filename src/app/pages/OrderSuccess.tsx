import { Link } from "react-router";
import { motion } from "motion/react";
import { CheckCircle2, Package, Home, ShoppingBag } from "lucide-react";

export const OrderSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-2xl mx-auto px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4"
        >
          Đặt hàng thành công!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-muted-foreground mb-8"
        >
          Cảm ơn bạn đã đặt hàng tại FlowerShop. Chúng tôi đã nhận được đơn hàng của bạn và sẽ liên hệ sớm nhất để xác nhận.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-pink-50 to-green-50 rounded-3xl p-8 mb-8 border border-border"
        >
          <div className="flex items-start gap-4 text-left">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="mb-2">Thông tin đơn hàng</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Mã đơn hàng: #FLS{Math.floor(Math.random() * 10000000)}</p>
                <p>Thời gian dự kiến giao hàng: 2-4 giờ</p>
                <p>Chúng tôi sẽ gửi thông tin chi tiết qua email/SMS</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            <Home className="w-5 h-5" />
            Về trang chủ
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-accent text-foreground px-8 py-4 rounded-full border border-border transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Tiếp tục mua sắm
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};
