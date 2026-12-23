import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        // flex-column los alinea uno abajo del otro en móvil; flex-md-row los separa a los extremos en PC
        <footer className="main-footer d-flex flex-column flex-md-row justify-content-md-between align-items-center text-center text-md-left py-3 px-3 gap-2" style={{ fontSize: '0.875rem' }}>
            
            {/* Sección de Copyright - Centrada en móviles, alineada a la izquierda en laptops */}
            <div className="mb-2 mb-md-0 text-truncate max-w-100">
                <strong>
                    Copyright &copy; 2014-{new Date().getFullYear()}{' '}
                    <Link to="https://adminlte.io" target="_blank" rel="noopener noreferrer" className="text-primary text-decoration-none">
                        AdminLTE.io
                    </Link>.
                </strong>{' '}
                <span className="text-muted d-block d-sm-inline">All rights reserved.</span>
            </div>

            {/* Sección de Versión - Centrada abajo en móviles, alineada a la derecha en laptops */}
            <div className="text-muted">
                <b>&nbsp;Version</b> 1.0.14
            </div>

        </footer>
    );
}

export default Footer;
