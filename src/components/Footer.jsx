import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#4A2F1E] text-[#F8F4EE]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-widest">MACBAG</h2>

            <p className="mt-5 text-sm leading-7 text-[#E8DED2]">
              Sevgi ilə hazırlanmış, zərifliyi və gündəlik rahatlığı bir araya
              gətirən əl işi çantalar.
            </p>

            <div className="mt-6 flex items-center gap-5">
              <a
                href="#"
                className="transition duration-300 hover:text-[#C57A34]"
              >
                <FaInstagram size={22} />
              </a>

              <a
                href="#"
                className="transition duration-300 hover:text-[#C57A34]"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="#"
                className="transition duration-300 hover:text-[#C57A34]"
              >
                <FaWhatsapp size={22} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">Sürətli Keçid</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link className="hover:text-[#C57A34]" to="/">
                  Ana Səhifə
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#C57A34]" to="/collection">
                  Kolleksiya
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#C57A34]" to="/about">
                  Haqqımızda
                </Link>
              </li>

              <li>
                <Link className="hover:text-[#C57A34]" to="/contact">
                  Əlaqə
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">Kateqoriyalar</h3>

            <ul className="space-y-3 text-sm">
              <li>Əl işi çantalar</li>
              <li>Yeni kolleksiya</li>
              <li>Ən çox satılanlar</li>
              <li>Aksesuarlar</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">Əlaqə</h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Strasburq, Fransa</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+33 6 XX XX XX XX</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@macbag.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-[#6B4B34] pt-6 text-center text-sm text-[#D8CFC4]">
          © 2026 MACBAG. Bütün hüquqlar qorunur.
        </div>
      </div>
    </footer>
  );
};

export default Footer;