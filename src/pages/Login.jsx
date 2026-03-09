import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Button } from 'primereact/button';
import { useState } from 'react';



const Login = () => {

    const [mostrarSenha, setMostrarSenha] = useState(false);

    const [senha, setSenha] = useState("");

    const [email, setEmail] = useState("");
    
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!senha || !email) {
        alert("Preencha todos os campos!");
        return;
    }

    alert(`
Email: ${email}
Nome: ${senha}
    `);

setSenha("");
setEmail("");
};
    return ( 
        <>
        <div style={{ 
                    backgroundColor: 'grey',
                    color: 'var(--primary-color-text)',
                    borderRadius: 'var(--border-radius)', 
                    padding: '3rem',
                    height: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                      }}>

            <form  onSubmit={handleSubmit}
                    style={{
                    backgroundColor: 'var(--surface-0)',
                    color: 'var(--text-color)',
                    padding: '0.75rem',
                    borderRadius: '0.75rem',
                }}>

                <h3>Seja bem-vindo</h3>

                <label htmlFor="email" style={{
                    display: 'block',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                    
                }}>Email</label>
                
                    <InputText
                    id='email'
                    type='email'
                    placeholder='email@email.com'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                    marginBottom: '2rem',
                    width: '100%',
                    
                    }}
                    />

                <label htmlFor="senhaa" style={{
                    display: 'block',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                    
                    
                }}>Senha
                </label>
                
                <div style={{marginBottom: '2rem',}}></div>

                <div style={{ position: "relative", marginBottom: "2rem" }}>
                    <InputText
                    id='senha'
                    placeholder='**********'
                    value={senha}
                    type={ mostrarSenha ? 'text': 'password'}
                    onChange={(e) => setSenha(e.target.value)}
                    style={{
                    width: '100%',
                    marginBottom: '2.5rem',
                    }}
                    />
                    <InputIcon
                    className={`pi ${mostrarSenha ? 'pi-eye' : 'pi-eye-slash'}`}
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    style={{
                    position:"absolute",
                    right:"10px",
                    top: "30%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                    marginLeft: "8px",
                    color: "#6b7280",
                    }}
                    />
                </div>

                    <Button label="Entrar"
                    type='submit'
                    style={{marginBottom: '2rem',
                    width: '100%', 
                    backgroundColor: '#C92071'}}/>

                
                   
            </form>
        </div>
        </>
     );
}
 
export default Login;