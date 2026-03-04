import './PaginaRecuperarSenha.css'
import Rodape from '../components/Rodape'
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CabecalhoRecuperar from '../components/CabecalhoRecuperar';
import { API_URL } from '../utils/config.ts';

const PaginaRecuperarSenha = () => {

    const [isSearching, setIsSearching] = useState(false);
    // Estado de erro centralizado
    const navigate = useNavigate();
    const [emailRecuperacao, setEmailRecuperacao] = useState("");
    const [erroBusca, setErroBusca] = useState("")

    useEffect(() => {
        document.title = "Esqueci a senha | Não consigo entrar | Facebook";
    }, []);

    const handleSolicitarSenha = async (e: React.FormEvent) => {
        e.preventDefault();
        setErroBusca("");



        setIsSearching(true);
        // Simulação de delay para teste de loading
        await new Promise(resolve => setTimeout(resolve, 1500));

        try {
            if (!emailRecuperacao.trim()) {
                setErroBusca("E-mail é obrigatório.");
                return;
            }
            
            const response = await fetch(`${API_URL}/esqueceu-senha`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: emailRecuperacao }),
            });

            const data = await response.json();

            if (response.ok) {
                alert("E-mail enviado! Verifique sua caixa de entrada.");
                setEmailRecuperacao("");
            } else {
                // --- CORREÇÃO AQUI ---
                // Se houver o array de erros (padrão Yup que configuramos no Back), pega a primeira mensagem
                if (data.errors && data.errors.length > 0) {
                    setErroBusca(data.errors[0].message);
                }
                // Fallback para erros de banco (404) ou mensagens simples
                else {
                    setErroBusca(data.message || "Ocorreu um erro inesperado.");
                }
            }
        } catch (err) {
            setErroBusca("Erro de conexão com o servidor.");
            console.log(err);
        } finally {
            setIsSearching(false);
        }
    };


    return (
        <div className='containerRecuoerarSenha'>
            <CabecalhoRecuperar />
            <div className='conteudoRecuperarSenha'>

                <form className='formRecuperarSenha' onSubmit={handleSolicitarSenha}>
                    <h2 className="tituloForm" >Encontre sua conta</h2>
                    <div className='containerConteudoForm'>
                        <p className='textoForm'>
                            Insira seu email ou número de celular para redifinir sua senha.
                        </p>
                        <input
                            type="text"
                            className='inputForm'
                            placeholder='Email ou número de celular'
                            value={emailRecuperacao}
                            onChange={(e) => setEmailRecuperacao(e.target.value)}
                        />
                        {erroBusca && (
                            <span className='erroBuscaForm'>
                                {erroBusca}
                            </span>
                        )}
                    </div>

                    <div className='containerBotoesForm'>
                        <button
                            type="button"
                            className='botaoCancelarForm'
                            onClick={() => navigate('/')}
                        >
                            Cancelar
                        </button>
                        <button type="submit" className='botaoPesquisarForm' disabled={isSearching}>
                            {isSearching ? "Enviando..." : "Pesquisar"}
                        </button>
                    </div>
                </form>
            </div>
            <Rodape />
        </div>
    )

}
export default PaginaRecuperarSenha