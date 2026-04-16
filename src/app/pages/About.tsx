import { motion } from "motion/react";
import { Heart, Leaf, Users, Award } from "lucide-react";

export const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Tận tâm",
      description: "Chúng tôi đặt trái tim vào từng bó hoa, mang đến niềm vui cho khách hàng",
    },
    {
      icon: Leaf,
      title: "Tươi mới",
      description: "Hoa được nhập khẩu trực tiếp, đảm bảo độ tươi và chất lượng cao nhất",
    },
    {
      icon: Users,
      title: "Tận tình",
      description: "Đội ngũ tư vấn nhiệt tình, hỗ trợ 24/7 cho mọi nhu cầu của bạn",
    },
    {
      icon: Award,
      title: "Uy tín",
      description: "Được hàng nghìn khách hàng tin tưởng và đánh giá cao",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Khách hàng hài lòng" },
    { number: "50,000+", label: "Đơn hàng thành công" },
    { number: "15+", label: "Năm kinh nghiệm" },
    { number: "100%", label: "Hoa tươi nhập khẩu" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1758749395541-3f661829d46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBzaG9wJTIwYm91cXVldCUyMGFycmFuZ2VtZW50fGVufDF8fHx8MTc3NjI1Mjg2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white max-w-2xl"
          >
            <h1 className="text-5xl mb-4">Về chúng tôi</h1>
            <p className="text-lg text-white/90">
              Mang vẻ đẹp thiên nhiên đến mọi nhà, tạo nên những khoảnh khắc đáng nhớ
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6">Câu chuyện của chúng tôi</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  FlowerShop được thành lập từ năm 2011 với niềm đam mê mang vẻ đẹp của hoa tươi 
                  đến với mọi người. Chúng tôi tin rằng mỗi bó hoa đều mang trong mình một câu 
                  chuyện, một thông điệp tình cảm đặc biệt.
                </p>
                <p>
                  Với đội ngũ florist chuyên nghiệp và tâm huyết, chúng tôi luôn tìm kiếm những 
                  loài hoa tươi đẹp nhất từ khắp nơi trên thế giới. Mỗi sản phẩm được chọn lọc 
                  kỹ càng và thiết kế độc đáo, phù hợp với từng dịp đặc biệt trong cuộc sống.
                </p>
                <p>
                  Hơn 15 năm hoạt động, FlowerShop tự hào đã phục vụ hơn 10,000 khách hàng và 
                  tạo nên 50,000 đơn hàng thành công, góp phần làm đẹp thêm những khoảnh khắc 
                  quan trọng của cuộc đời.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1700142611715-8a023c5eb8c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZmxvd2VycyUyMGJvdXF1ZXQlMjB3aGl0ZXxlbnwxfHx8fDE3NzYzMzg4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Our Story"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-8 rounded-3xl shadow-xl">
                <div className="text-4xl mb-2">15+</div>
                <div className="text-sm">Năm kinh nghiệm</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-to-b from-pink-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Giá trị cốt lõi</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Những giá trị mà chúng tôi luôn hướng tới trong từng sản phẩm và dịch vụ
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary via-pink-300 to-pink-200 rounded-3xl p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center text-white"
                >
                  <div className="text-4xl lg:text-5xl mb-2">{stat.number}</div>
                  <div className="text-sm lg:text-base text-white/90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gradient-to-b from-white to-pink-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="mb-6">Sứ mệnh của chúng tôi</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Tại FlowerShop, chúng tôi không chỉ bán hoa - chúng tôi mang đến những cảm xúc, 
              những thông điệp yêu thương và sự quan tâm. Mỗi bó hoa là một tác phẩm nghệ thuật, 
              được tạo ra với tình yêu và sự tận tâm, nhằm làm đẹp thêm cuộc sống của bạn và 
              những người bạn yêu thương.
            </p>
            <div className="inline-block bg-white rounded-3xl px-8 py-6 shadow-lg border border-border">
              <p className="text-primary italic">
                "Hoa là ngôn ngữ của tình yêu và niềm vui. Chúng tôi giúp bạn truyền tải thông điệp đó."
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
