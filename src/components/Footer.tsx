import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";
import logo from "@/assets/lapalab-icon.png";

// PDF da política de privacidade (arquivo em public/politica-privacidade.pdf)
const POLITICA_PRIVACIDADE_URL =
  import.meta.env.VITE_POLITICA_PRIVACIDADE_URL || "/politica-privacidade.pdf";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Logo */}
          <div className="bg-white rounded-[10px] px-4 py-2">
            <img src={logo} alt="LapaLab" className="h-6" />
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          {/* Copyright e Política de Privacidade */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} LapaLab. Todos os direitos reservados.
            </p>
            <a
              href={POLITICA_PRIVACIDADE_URL}
              download="Politica-de-Privacidade-LapaLab.pdf"
              className="text-sm text-muted-foreground hover:text-primary underline underline-offset-2 transition-colors"
            >
              Política de Privacidade
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;