import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../utils/config';

export const useAuth = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({ email: "", password: "" });

    const handleLogin = async (e?: React.FormEvent) => {
        e?.preventDefault();

        const emailEmpty = !email;
        const passwordEmpty = !password;

        // Se houver erros de validação, mostra o loading, espera, e então mostra o erro.

        // Continua para a lógica da API se não houver erros de validação
        setErrors({ email: "", password: "" });
        setIsLoading(true);

        await new Promise(resolve => setTimeout(resolve, 1500));

        try {
            if (emailEmpty || passwordEmpty) {
                if (emailEmpty && passwordEmpty) {
                    setErrors({ email: "Obrigatório preencher todos os campos", password: " " });
                } else if (emailEmpty) {
                    setErrors({ email: "Email é obrigatório", password: "" });
                } else { // Apenas a senha está vazia
                    setErrors({ email: "", password: "Senha é obrigatória" });
                }
                return;
            }
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, senha: password }),
            });

            const data = await response.json();

            if (response.status === 200) {
                localStorage.setItem("token", data.token);
                navigate(`/logado?u=${data.usuario.id}`);
            } else {
                const errorMap: { [key: number]: { email?: string; password?: string } } = {
                    404: { email: "Email não cadastrado" },
                    401: { password: "Senha incorreta" },
                    400: { email: data.errors?.[0]?.message || "Formato de e-mail inválido" }
                };

                const errorData = errorMap[response.status];

                if (errorData) {
                    setErrors(prev => ({ ...prev, ...errorData }));
                } else {
                    setErrors({ email: "Erro ao entrar. Tente novamente.", password: "" });
                }
            }
        } catch (err) {
            setErrors({ email: "Erro de conexão com o servidor.", password: "" });
            console.error("Erro no login:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        isLoading,
        errors,
        handleLogin,
    };
};
