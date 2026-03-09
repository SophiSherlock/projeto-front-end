import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#1F1F1F",
        padding: "60px 80px",
        color: "white",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
          marginBottom: "40px"
        }}
      >
    
        <div>
          <img src="../img/logo-footer.svg" alt="" />

          <p
            style={{
              fontSize: "14px",
              color: "#9CA3AF",
              marginBottom: "20px",
              lineHeight: "22px"
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore.
          </p>

          <div style={{ display: "flex", gap: "16px" }}>
            <FaFacebookF style={{ cursor: "pointer" }} />
            <FaInstagram style={{ cursor: "pointer" }} />
            <FaTwitter style={{ cursor: "pointer" }} />
          </div>
        </div>

     
        <div>
          <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>Informação</h3>

          <ul style={{ fontSize: "14px", color: "#9CA3AF", lineHeight: "28px", listStyle:"none", padding: 0, }}>
            <li>Sobre Drip Store</li>
            <li>Segurança</li>
            <li>Wishlist</li>
            <li>Blog</li>
            <li>Trabalhe conosco</li>
            <li>Meus Pedidos</li>
          </ul>
        </div>

      
        <div>
          <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>Categorias</h3>

          <ul style={{ fontSize: "14px", color: "#9CA3AF", lineHeight: "28px", listStyle:"none", padding: 0,}}>
            <li>Camisetas</li>
            <li>Calças</li>
            <li>Bonés</li>
            <li>Headphones</li>
            <li>Tênis</li>
          </ul>
        </div>

      
        <div>
          <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>Contato</h3>

          <p
            style={{
              fontSize: "14px",
              color: "#9CA3AF",
              lineHeight: "22px",
              marginBottom: "10px"
            }}
          >
            Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE,
            60150-161
          </p>

          <p style={{ fontSize: "14px", color: "#9CA3AF" }}>
            (85) 3051-3411
          </p>
        </div>
      </div>

      
      <div
        style={{
          borderTop: "1px solid #3F3F3F",
          paddingTop: "20px",
          textAlign: "center",
          fontSize: "13px",
          color: "#9CA3AF"
        }}
      >
        © 2022 Digital College
      </div>
    </footer>
  );
};

export default Footer;