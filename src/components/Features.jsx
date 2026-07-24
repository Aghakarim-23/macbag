import { motion } from "framer-motion";
import {
  FaGem,
  FaLeaf,
  FaHandSparkles,
  FaShippingFast,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaHandSparkles />,
    title: "Əl işi istehsal",
    description:
      "Hər bir çanta peşəkar ustalar tərəfindən xüsusi diqqətlə hazırlanır.",
  },
  {
    id: 2,
    icon: <FaGem />,
    title: "Premium keyfiyyət",
    description:
      "Yüksək keyfiyyətli materiallardan istifadə edərək uzunömürlü məhsullar hazırlayırıq.",
  },
  {
    id: 3,
    icon: <FaLeaf />,
    title: "Zərif dizayn",
    description:
      "Minimalist və müasir görünüşü ilə hər geyim tərzinə uyğunlaşır.",
  },
  {
    id: 4,
    icon: <FaShippingFast />,
    title: "Sürətli çatdırılma",
    description:
      "Sifarişləriniz təhlükəsiz şəkildə qısa müddətdə sizə çatdırılır.",
  },
];

const Features = () => {
  return (
    <section className="bg-[#4A2F1E] py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <span className="uppercase tracking-[5px] text-[#C57A34]">
            Niyə MACBAG?
          </span>

          <h2 className="mt-5 text-5xl font-bold leading-tight text-white">
            Hər çanta bir
            <br />
            sənət əsəridir.
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-300">
            Biz yalnız çanta hazırlamırıq.
            Hər məhsul gündəlik istifadə üçün rahatlığı,
            zərifliyi və uzunömürlü keyfiyyəti bir araya gətirir.
          </p>

          <button className="mt-10 rounded-full bg-[#C57A34] px-8 py-4 font-semibold text-white transition hover:scale-105">
            Kolleksiyanı Kəşf Et
          </button>
        </motion.div>

        {/* Right */}

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="rounded-3xl border border-[#6B4C37] bg-[#563827] p-8 transition"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#C57A34] text-2xl text-white">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;