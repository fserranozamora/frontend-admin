import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from "../../componentes/Footer";
import APIInvoke from '../../configuracion/APIInvoke';
import swal from 'sweetalert';

const Login = () => {
    const navigate = useNavigate();

    // Estado inicial
    const [usuario, setUsuario] = useState({
        email: '',
        password: ''
    });

    const { email, password } = usuario;

    const onChange = (e) => {
        setUsuario({
            ...usuario,
            [e.target.name]: e.target.value
        });
    };

    useEffect(() => {
        document.getElementById("email")?.focus();
    }, []);

    const IniciarSesion = async () => {
        // Validar longitud de contraseña
        if (password.length < 8) {
            swal({
                title: 'Error',
                text: 'La contraseña debe tener al menos 8 caracteres',
                icon: 'error',
                buttons: {
                    confirm: {
                        text: 'OK',
                        value: true,
                        visible: true,
                        className: 'btn btn-danger',
                        closeModal: true
                    }
                }
            });
            return;
        }

        try {
            const data = {
                email: usuario.email,
                password: usuario.password
            };

            const response = await APIInvoke.invokePOST('/api/auth', data);

            // Validar si la respuesta no contiene token o si trae un mensaje de error explícito
            if (!response || !response.token || response.msg === 'El usuario no existe ' || response.msg === 'contraseña incorrecta') {
                const msg = response?.msg || "No fue posible iniciar sesión, revise sus datos de acceso";
                
                swal({
                    title: 'Error de acceso',
                    text: msg,
                    icon: 'error',
                    buttons: {
                        confirm: {
                            text: 'OK',
                            value: true,
                            visible: true,
                            className: 'btn btn-danger',
                            closeModal: true
                        }
                    }
                });
            } else {
                // Si la autenticación es exitosa, se guarda el token y redirige
                const jwt = response.token;
                localStorage.setItem('token', jwt);
                navigate("/home");
            }
        } catch (error) {
            console.error(error);
            swal({
                title: 'Error de conexión',
                text: 'No se pudo conectar con el servidor. Inténtalo más tarde.',
                icon: 'error',
                buttons: {
                    confirm: {
                        text: 'OK',
                        className: 'btn btn-danger'
                    }
                }
            });
        }
    };

    const onSubmit = (e) => {
        e.preventDefault();
        IniciarSesion();
    };

    return (
        <div className="hold-transition login-page">
            <div className="login-box">
                <div className="login-logo">
                    <Link to={"#"}><b>Iniciar</b> Sesión</Link>
                </div>
                <div className="card">
                    <div className="card-body login-card-body">
                        <p className="login-box-msg">Acceso a la plataforma</p>

                        <form onSubmit={onSubmit}>
                            <div className="input-group mb-3">
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Email"
                                    id="email"
                                    name="email"
                                    value={email}
                                    onChange={onChange}
                                    required
                                />
                                <div className="input-group-append">
                                    <div className="input-group-text">
                                        <span className="fas fa-envelope" />
                                    </div>
                                </div>
                            </div>

                            <div className="input-group mb-3">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Password"
                                    id="password"
                                    name="password"
                                    value={password}
                                    onChange={onChange}
                                    required
                                />
                                <div className="input-group-append">
                                    <div className="input-group-text">
                                        <span className="fas fa-lock" />
                                    </div>
                                </div>
                            </div>

                            <div className="social-auth-links text-center mb-3">
                                <button type="submit" className="btn btn-block btn-primary">
                                    Ingresar
                                </button>
                                <Link to={"/Registro"} className="btn btn-block btn-danger">
                                    Registrar usuario
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Login;
