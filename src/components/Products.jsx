import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Dəri Əl Çantası",
    price: "149 ₼",
    image: "https://picsum.photos/500/650?random=1",
  },
  {
    id: 2,
    name: "Premium Çiyin Çantası",
    price: "179 ₼",
    image: "https://picsum.photos/500/650?random=2",
  },
  {
    id: 3,
    name: "Klassik Model",
    price: "129 ₼",
    image: "https://picsum.photos/500/650?random=3",
  },
];

const Products = () => {
  return (
    <section className="bg-[#F8F4EE] py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Başlıq */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="uppercase tracking-[5px] text-[#C57A34]">
            Kolleksiya
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#4A2F1E]">
            Populyar Məhsullar
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[#6B5544]">
            Əl işi ilə hazırlanmış, zərif və keyfiyyətli çantalarımızı
            kəşf edin.
          </p>
        </motion.div>

        {/* Məhsullar */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl bg-white shadow-xl"
            >
              <div className="overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="h-96 w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-[#4A2F1E]">
                  {product.name}
                </h3>

                <p className="mt-3 text-2xl font-bold text-[#C57A34]">
                  {product.price}
                </p>

                <button className="mt-6 flex items-center gap-3 rounded-full bg-[#4A2F1E] px-6 py-3 text-white transition duration-300 hover:bg-[#C57A34]">
                  Ətraflı
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;