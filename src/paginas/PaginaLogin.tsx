import "./PaginaLogin.css";
import IconeOlho from "../components/icones/IconeOlho";
import IconeOlhoFechado from "../components/icones/IconeOlhoFechado";
import Rodape from "../components/Rodape";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";

function PaginaLogin() {
    const {
        email,
        setEmail,
        password,
        setPassword,
        isLoading,
        errors,
        handleLogin,
    } = useAuth();
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const navigate = useNavigate();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleLogin();
        }
    };
    return (
        <div>

            <div id="containerConteudo">
                <div id="container">
                    <div id="containerLogo" >
                        <img id="logo" src="https://static.xx.fbcdn.net/rsrc.php/y1/r/4lCu2zih0ca.svg" alt="Facebook"></img>
                        <h2>O Facebook ajuda você a se conectar e compartilhar com as pessoas que fazem parte da sua vida.</h2>
                    </div>
                    <div id="containerLogin">
                        <div id="login">
                            <div className="loginInputEErro">
                                <input
                                    type="text"
                                    className={`inputTextEmail ${errors.email ? "input-error-login" : ""}`}
                                    name="email"
                                    id="email"
                                    placeholder="Email ou telefone"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    disabled={isLoading}
                                />
                                <div className={`bordaInputPassword ${errors.password ? "input-error-login" : ""}`} >
                                    <input
                                        type={mostrarSenha ? "text" : "password"}
                                        className="inputText"
                                        name="pass"
                                        id="pass"
                                        placeholder="Senha"
                                        aria-label="Senha"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        disabled={isLoading}
                                    />
                                    {password != "" &&
                                        <div id="iconeOlho" onClick={() => setMostrarSenha((prev) => !prev)}>
                                            {mostrarSenha ? <IconeOlho /> : <IconeOlhoFechado />}
                                        </div>
                                    }
                                </div>
                                {errors.email && <span className="loginErros">{errors.email}</span>}
                                {errors.password && <span className="loginErros">{errors.password}</span>}
                            </div>
                            <button
                                className="buttonEntrar"
                                type="submit"
                                onClick={handleLogin}
                                disabled={isLoading}
                            >
                                {isLoading ? "Entrando..." : "Entrar"}
                            </button>
                            <Link className="novaSenha" to="/recuperar/senha">
                                Esqueceu a senha?
                            </Link>
                            <hr id="borderTopButton" />
                            <button
                                className="buttonConta"
                                type="button"
                                onClick={() => navigate("/cadastro")}
                            >
                                Criar nova conta
                            </button>
                        </div>
                        <div id="msgContainer"> <a href="https://www.facebook.com/pages/create/?ref_type=registration_form">Crie uma Página </a>para uma celebridade, uma marca ou uma empresa.</div>
                    </div>
                </div>
            </div>
            <Rodape />
        </div>
    )
}

export default PaginaLogin