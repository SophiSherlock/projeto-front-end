const Home = () => {
  return (
    <main style={{ padding: "40px 80px", fontFamily: "Arial" }}>

      <section
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#f5f5f5",
          padding: "40px",
          borderRadius: "8px",
          marginBottom: "40px"
        }}
      >
        <div>
          <p style={{ color: "#C92071", fontWeight: "bold" }}>
            Melhores ofertas personalizadas
          </p>

          <h1 style={{ fontSize: "40px", margin: "10px 0" }}>
            Queima de estoque Nike 🔥
          </h1>

          <p style={{ color: "#666", maxWidth: "400px" }}>
            Consiga looks perfeitos com até 60% de desconto nas marcas
            selecionadas.
          </p>

          <button
            style={{
              marginTop: "20px",
              background: "#C92071",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Ver Ofertas
          </button>
        </div>

        <img
          src="../img/produc-image-5.jpeg"
          alt="tenis"
          style={{width: "50%"}}
        />
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>Coleções em destaque</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          <div style={{ background: "#E7EDF5", padding: "20px", borderRadius: "8px" }}>
            <p style={{ color: "#C92071", fontWeight: "bold" }}>30% OFF</p>
            <h3>Novo drop Supreme</h3>
            <button style={{ marginTop: "10px" }}>Comprar</button>
          </div>

          <div style={{ background: "#E7EDF5", padding: "20px", borderRadius: "8px" }}>
            <p style={{ color: "#C92071", fontWeight: "bold" }}>30% OFF</p>
            <h3>Coleção Adidas</h3>
            <button style={{ marginTop: "10px" }}>Comprar</button>
          </div>

          <div style={{ background: "#E7EDF5", padding: "20px", borderRadius: "8px" }}>
            <p style={{ color: "#C92071", fontWeight: "bold" }}>30% OFF</p>
            <h3>Novo Beats Bass</h3>
            <button style={{ marginTop: "10px" }}>Comprar</button>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>Coleções em destaque</h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          <div>👕 Camisetas</div>
          <div>👖 Calças</div>
          <div>🎧 Headphones</div>
          <div>👟 Tênis</div>
        </div>
      </section>

      <section>
        <h2>Produtos em alta</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          {[1,2,3,4,5,6,7,8].map((produto) => (
            <div
              key={produto}
              style={{
                border: "1px solid #eee",
                padding: "15px",
                borderRadius: "8px"
              }}
            >
              <img
                src="../img/produc-image-1.jpeg"
                alt="produto"
                style={{ width: "100%" }}
              />

              <p style={{ color: "#999", fontSize: "12px" }}>
                Tênis
              </p>

              <h4>K-Swiss V8 - Masculino</h4>

              <p>
                <span style={{ textDecoration: "line-through", color: "#999" }}>
                  $200
                </span>{" "}
                <strong>$100</strong>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "60px",
          background: "#f5f5f5",
          padding: "40px",
          borderRadius: "8px"
        }}
      >

        <div style={{ maxWidth: "400px" }}>
          <p style={{ color: "#C92071", fontWeight: "bold" }}>
            Oferta especial
          </p>

          <h2>Air Jordan edição de colecionador</h2>

          <p style={{ color: "#666" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos soluta ut eius perferendis hic natus velit. Placeat veniam, ut, blanditiis ab saepe voluptatum quia quo voluptas quibusdam aspernatur nostrum provident.
          </p>




          <button
            style={{
              marginTop: "20px",
              background: "#C92071",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "6px"
            }}
          >
            Ver Coleção
          </button>
        </div>
        <img src="../img/produc-image-3.jpeg" 
        alt="tenis"
        style={{width: "50%"}}/>

      </section>

    </main>
  );
};

export default Home;