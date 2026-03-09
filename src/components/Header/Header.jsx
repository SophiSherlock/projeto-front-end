import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaShoppingCart } from "react-icons/fa";

const HeaderContainer = styled.header`
  background-color: white;
  padding: 20px 60px;
  border-bottom: 1px solid #eee;
`;

const TopHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;


const Logo = styled.h1`
  color: #C92071;
  font-size: 22px;
  font-weight: bold;
  
`;


const Search = styled.input`
  width: 400px;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const Register = styled.a`
  font-size: 14px;
  color: #555;
`;

const LoginButton = styled.button`
  background-color: #C92071;
  color: white;
  border: none;
  padding: 8px 18px;
  border-radius: 6px;
  cursor: pointer;

`;

const Cart = styled.div`
  font-size: 20px;
  color: #C92071;
  cursor: pointer;
`;

const Nav = styled.nav`
  margin-top: 20px;
`;

const Menu = styled.ul`
  display: flex;
  gap: 30px;
  list-style: none;
  padding: 0;
`;

const MenuItem = styled.li`
  a{
    text-decoration: none;
    color: #555;
    font-size: 14px;
  }

  a:hover{
    color: #C92071;
  }
`;

const Active = styled(Link)`
  color: #C92071 !important;
  font-weight: 600;
`;

const Header = () => {
  return (
    <HeaderContainer>

      <TopHeader>
        <Logo><img src="../img/logo-header.svg" alt="" /></Logo>

        <Search placeholder="Pesquisar produto..." />

        <Actions>
          <Register>Cadastre-se</Register>
          <LoginButton>
              <Link to="/login">Entrar</Link>
          </LoginButton>

          <Cart>
            <FaShoppingCart />
          </Cart>
        </Actions>
      </TopHeader>

      <Nav>
        <Menu>
          <MenuItem>
            <Active to="/">Home</Active>
          </MenuItem>

          <MenuItem>
            <Link to="/produtos">Produtos</Link>
          </MenuItem>

          <MenuItem>
            <Link to="/categorias">Categorias</Link>
          </MenuItem>

          <MenuItem>
            <Link to="/pedidos">Meus Pedidos</Link>
          </MenuItem>
        </Menu>
      </Nav>

    </HeaderContainer>
  );
};

export default Header;