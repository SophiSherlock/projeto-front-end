import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Container = styled.div`
  display: flex;
  padding: 40px;
  background: #f9f8fe; 
  gap: 30px;
  min-height: 100vh;
`;

const Sidebar = styled.div`
  width: 250px;
  background: white;
  padding: 25px;
  border-radius: 8px;
  height: fit-content;

  h3 { margin-bottom: 20px; font-size: 18px; color: #474747; }
  h4 { margin: 15px 0 10px; font-size: 14px; color: #474747; border-top: 1px solid #eee; padding-top:10px;}
  label { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 14px; color: #474747; cursor: pointer;}
`;

const ProductsArea = styled.div`
  flex: 1;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  
  p { font-weight: bold; color: #474747; }
  select { padding: 10px; border-radius: 4px; border: 1px solid #474747; outline: none; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

const Card = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  position: relative;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
`;

const Badge = styled.div`
  position: absolute;
  top: 15px;
  left: 15px;
  background: #E7FF86;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: bold;
  border-radius: 20px;
  z-index: 1;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: contain;
  margin-bottom: 15px;
`;

const ProductName = styled.p`
  color: #474747;
  font-size: 16px;
  margin-bottom: 10px;
`;

const Price = styled.div`
  span { text-decoration: line-through; color: #999; margin-right: 8px; font-size: 14px; }
  strong { font-size: 20px; color: #1f1f1f; }
`;

const FloatButton = styled.div`
  position: fixed;
  bottom: 40px;
  right: 40px;
  width: 60px;
  height: 60px;
  background: #ff5a2c;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  box-shadow: 0 8px 15px rgba(255, 90, 44, 0.3);
  cursor: pointer;
`;

const Produtos = () => {
  const produtos = [
    { id: 1, nome: "K-Swiss V8 - Masculino", preco: 100, antigo: 200 },
    { id: 2, nome: "K-Swiss V8 - Masculino", preco: 100, antigo: 200 },
    { id: 3, nome: "K-Swiss V8 - Masculino", preco: 100, antigo: 200 },
    { id: 4, nome: "K-Swiss V8 - Masculino", preco: 100, antigo: 200 },
    { id: 5, nome: "K-Swiss V8 - Masculino", preco: 100, antigo: 200 },
    { id: 6, nome: "K-Swiss V8 - Masculino", preco: 100, antigo: 200 },
  ];

  return (
    <Container>
      <Sidebar>
        <h3>Filtrar por</h3>
        <h4>Marca</h4>
        {["Adidas", "Calvin Klein", "K-Swiss", "Nike"].map(m => (
          <label key={m}><input type="checkbox" /> {m}</label>
        ))}

      </Sidebar>

      <ProductsArea>
        <TopBar>
          <p>Resultados para "Blusas" - {produtos.length} produtos</p>
          <select>
            <option>Ordenar por: mais relevantes</option>
          </select>
        </TopBar>

        <Grid>
          {produtos.map((produto) => (
            <StyledLink key={produto.id} to={`/produto/${produto.id}`}>
              <Card>
                <Badge>30% OFF</Badge>
                <ProductImage src="../img/product-thumb-2.jpeg" alt={produto.nome} />
                <ProductName>{produto.nome}</ProductName>
                <Price>
                  <span>${produto.antigo}</span>
                  <strong>${produto.preco}</strong>
                </Price>
              </Card>
            </StyledLink>
          ))}
        </Grid>
      </ProductsArea>
    </Container>
  );
};

export default Produtos;