import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
// import Bag from "../assets/bag.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8F4EE]">
      {/* Blur Background */}
      <div className="absolute left-[-120px] top-[-80px] h-80 w-80 rounded-full bg-[#C57A34]/10 blur-3xl"></div>

      <div className="absolute bottom-[-100px] right-[-100px] h-96 w-96 rounded-full bg-[#4A2F1E]/10 blur-3xl"></div>

      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-between gap-16 px-6 py-20 lg:flex-row">
        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <span className="uppercase tracking-[5px] text-[#C57A34]">
            Əl işi kolleksiyası
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight text-[#4A2F1E] lg:text-7xl">
            Zəriflik
            <br />
            Hər Detalda.
          </h1>

          <p className="mt-8 text-lg leading-8 text-[#6B5544]">
            Müasir üslub, əl işinin incəliyi və keyfiyyətli materialların bir
            araya gəldiyi xüsusi çanta kolleksiyamızı kəşf edin.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="flex items-center gap-3 rounded-full bg-[#C57A34] px-8 py-4 text-white transition duration-300 hover:scale-105 hover:bg-[#b86922]">
              Kolleksiyaya Bax
              <FaArrowRight />
            </button>

            <button className="rounded-full border border-[#4A2F1E] px-8 py-4 text-[#4A2F1E] transition duration-300 hover:bg-[#4A2F1E] hover:text-white">
              Ətraflı
            </button>
          </div>

          {/* Statistikalar */}

          <div className="mt-16 flex gap-12">
            <div>
              <h3 className="text-3xl font-bold text-[#4A2F1E]">500+</h3>

              <p className="mt-2 text-sm text-gray-600">Məmnun Müştəri</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#4A2F1E]">40+</h3>

              <p className="mt-2 text-sm text-gray-600">Xüsusi Model</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#4A2F1E]">100%</h3>

              <p className="mt-2 text-sm text-gray-600">Əl İşi</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <motion.img
            src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"
            alt="Əl işi çanta"
            className="w-[500px] lg:w-[600px] rounded-2xl shadow-2xl"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl text-[#C57A34]"
      >
        ↓
      </motion.div>
    </section>
  );
};

export default HeroSection;
