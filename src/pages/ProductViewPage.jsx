import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import styled from "styled-components";


const Container = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 40px;
`;

const Breadcrumb = styled.p`
  color: #8f8f8f;
  font-size: 14px;
  margin-bottom: 25px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
`;

const Gallery = styled.div``;

const MainImageBox = styled.div`
  background: #f3f3ff;
  padding: 40px;
  border-radius: 8px;
  position: relative;
  display: flex;
  justify-content: center;
`;

const Badge = styled.div`
  position: absolute;
  top: 15px;
  left: 15px;
  background: #e7ff86;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: bold;
  border-radius: 20px;
`;

const MainImage = styled.img`
  width: 320px;
`;

const Thumbnails = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;
`;

const Thumb = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 6px;
  background: #fff4ef;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;


const Info = styled.div``;

const Title = styled.h1`
  font-size: 26px;
  color: #474747;
`;

const Category = styled.p`
  color: #8f8f8f;
  font-size: 13px;
  margin-top: 5px;
`;

const Rating = styled.div`
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Stars = styled.span`
  color: #ffc107;
`;

const Score = styled.span`
  background: #ffc107;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
`;

const Reviews = styled.span`
  color: #8f8f8f;
  font-size: 13px;
`;

const PriceBox = styled.div`
  margin-top: 15px;
`;

const Price = styled.span`
  font-size: 28px;
  font-weight: bold;
  color: #1f1f1f;
`;

const OldPrice = styled.span`
  margin-left: 10px;
  text-decoration: line-through;
  color: #999;
`;

const Description = styled.p`
  margin-top: 20px;
  color: #666;
  line-height: 1.4;
`;

const Section = styled.div`
  margin-top: 30px;
`;

const Sizes = styled.div`
  display: flex;
  gap: 10px;
`;

const SizeButton = styled.button`
  width: 45px;
  height: 45px;
  border: 1px solid ${(p) => (p.active ? "#ff5a2c" : "#ccc")};
  background: ${(p) => (p.active ? "#fff1ec" : "white")};
  cursor: pointer;
`;

const Colors = styled.div`
  display: flex;
  gap: 12px;
`;

const ColorCircle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${(p) => p.color};
  border: 2px solid ${(p) => (p.active ? "#ff5a2c" : "transparent")};
  cursor: pointer;
`;

const BuyButton = styled.button`
  margin-top: 30px;
  background: #ff5a2c;
  color: white;
  border: none;
  padding: 15px 40px;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
`;


const RelatedSection = styled.div`
  margin-top: 70px;
`;

const RelatedHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const RelatedTitle = styled.h2`
  font-size: 20px;
  color: #474747;
`;

const SeeAll = styled(Link)`
  color: #ff5a2c;
  text-decoration: none;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
`;

const Card = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
`;

const CardImage = styled.img`
  width: 100%;
  height: 120px;
  object-fit: contain;
`;

const CardName = styled.p`
  margin-top: 10px;
  color: #474747;
`;

const CardPrice = styled.div`
  margin-top: 5px;
`;

const Produto = () => {

  const { id } = useParams();

  const [size, setSize] = useState("41");
  const [color, setColor] = useState("red");

  const sizes = ["39","40","41","42","43"];

  const colors = [
    { id: "cyan", hex: "#00FFFF" },
    { id: "red", hex: "#FF4D4D" },
    { id: "gray", hex: "#444" },
    { id: "purple", hex: "#6A5ACD" }
  ];

  return (
    <Container>

      <Breadcrumb>
        Home / Produtos / Tênis / Nike
      </Breadcrumb>

      <Grid>

        <Gallery>

          <MainImageBox>
            <Badge>30% OFF</Badge>
            <MainImage src="../img/product-thumb-2.jpeg" />
          </MainImageBox>

          <Thumbnails>
            {[1,2,3,4].map((i)=>(
              <Thumb key={i}>
                <img src="../img/product-2-2.jpg" width="90%"/>
              </Thumb>
            ))}
          </Thumbnails>

        </Gallery>

        <Info>

          <Title>Tênis Nike Revolution 6 Next Nature Masculino</Title>

          <Category>Casual | Nike | REF:38415711</Category>

          <Rating>
            <Stars>★★★★★</Stars>
            <Score>4.7</Score>
            <Reviews>(90 avaliações)</Reviews>
          </Rating>

          <PriceBox>
            <Price>R$219</Price>
            <OldPrice>R$219</OldPrice>
          </PriceBox>

          <Description>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Description>

          <Section>
            <h4>Tamanho</h4>

            <Sizes>
              {sizes.map((s)=>(
                <SizeButton
                  key={s}
                  active={size === s}
                  onClick={()=>setSize(s)}
                >
                  {s}
                </SizeButton>
              ))}
            </Sizes>
          </Section>

          <Section>
            <h4>Cores</h4>

            <Colors>
              {colors.map((c)=>(
                <ColorCircle
                  key={c.id}
                  color={c.hex}
                  active={color === c.id}
                  onClick={()=>setColor(c.id)}
                />
              ))}
            </Colors>
          </Section>

          <BuyButton>COMPRAR</BuyButton>

        </Info>

      </Grid>

      <RelatedSection>

        <RelatedHeader>
          <RelatedTitle>Produtos Relacionados</RelatedTitle>
          <SeeAll to="/produtos">Ver todos →</SeeAll>
        </RelatedHeader>

        <RelatedGrid>

          {[1,2,3,4].map((p)=>(
            <Card key={p}>

              <CardImage src="../img/product-thumb-4.jpeg"/>

              <CardName>K-Swiss V8 - Masculino</CardName>

              <CardPrice>
                <span style={{textDecoration:"line-through",color:"#999"}}>
                  $200
                </span>

                <strong style={{marginLeft:"6px"}}>$100</strong>
              </CardPrice>

            </Card>
          ))}

        </RelatedGrid>

      </RelatedSection>

    </Container>
  );
};

export default Produto;