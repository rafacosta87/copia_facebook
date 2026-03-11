import { Loader2 } from "lucide-react"
import IconeCabecalho from "./icones/IconeCabecalho"
import { Link } from "react-router-dom"
import './CabecalhoRecuperar.css'
import { useAuth } from "../hooks/useAuth"

const CabecalhoRecuperar = () => {
    const { email, setEmail, password, setPassword, isLoading, errors, handleLogin } = useAuth();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleLogin();
        }
    };

    return (
        <div className="containerCabecalhoForm">
            <Link to="/" className='iconeCabecalho' title="Facebook">
                <IconeCabecalho />
            </Link>

            <div className='inputsELinks'>
                <div className='grupoInput'>
                    <input
                        className="inputRecuperarSenha"
                        placeholder="Email ou telefone"
                        aria-label="Email ou telefone"
                        type="email"
                        value={email}
                        name="email"
                        onChange={e => setEmail(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isLoading}
                    />
                    {errors.email && <span className="mensagemErro">{errors.email}</span>}
                </div>
                <div className='grupoInput'>
                    <input
                        className="inputRecuperarSenha"
                        placeholder="Senha"
                        aria-label="Senha"
                        type="password"
                        value={password}
                        name="senha"
                        onChange={e => setPassword(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isLoading}
                    />
                    {errors.password && <span className="mensagemErro">{errors.password}</span>}
                </div>
                <button
                    className='botaoCabecalho'
                    onClick={handleLogin}
                    disabled={isLoading}
                >
                    {isLoading ? <Loader2 className="animate-spin" color='white' /> : "Entrar"}
                </button>
                <a className="linkCabecalho" href="/recuperar/senha" target="_blank">Esqueceu a conta?</a>
            </div>
        </div>
    )
}
export default CabecalhoRecuperar
