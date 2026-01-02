import React, { useState } from 'react';
import { User, Lock } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    console.log('Login:', { email, password, rememberMe });
    setTimeout(() => {
      setIsLoading(false);
      alert('Login enviado!');
    }, 1000);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px',
      boxSizing: 'border-box'

    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '420px', 
        position: 'relative' 
      }}>
        
        {/* Avatar circular */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          position: 'relative', 
          zIndex: 10, 
          marginBottom: '-40px' 
        }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            backgroundColor: '#334155',
            border: '4px solid #475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <User style={{ width: '40px', height: '40px', color: '#cbd5e1' }} />
          </div>
        </div>

        {/* Contenedor principal */}
        <div style={{ 
          backgroundColor: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(8px)',
          borderRadius: '16px',
          padding: '32px',
          paddingTop: '64px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid rgba(71, 85, 105, 0.6)'
        }}>
          
          {/* Campo Email */}
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <User style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              color: '#64748b',
              pointerEvents: 'none',
              zIndex: 10
            }} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email ID"
              style={{
                width: '100%',
                paddingLeft: '40px',
                paddingRight: '16px',
                paddingTop: '12px',
                paddingBottom: '12px',
                backgroundColor: '#cbd5e1',
                border: 'none',
                borderRadius: '6px',
                color: '#0f172a',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          {/* Campo Password */}
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <Lock style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              color: '#64748b',
              pointerEvents: 'none',
              zIndex: 10
            }} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              style={{
                width: '100%',
                paddingLeft: '40px',
                paddingRight: '16px',
                paddingTop: '12px',
                paddingBottom: '12px',
                backgroundColor: '#cbd5e1',
                border: 'none',
                borderRadius: '6px',
                color: '#0f172a',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          {/* Remember me y Forgot password */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            marginTop: '8px',
            marginBottom: '20px'
          }}>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              cursor: 'pointer' 
            }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
              />
              <span style={{ color: '#cbd5e1', fontSize: '14px' }}>
                Recordarme
              </span>
            </label>
            <button
              type="button"
              onClick={() => alert('Recuperación de contraseña')}
              style={{
                color: '#94a3b8',
                fontSize: '14px',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Botón Login */}
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            style={{
              width: '100%',
              paddingTop: '12px',
              paddingBottom: '12px',
              backgroundColor: '#334155',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
              letterSpacing: '0.1em',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              marginTop: '20px'
            }}
          >
            {isLoading ? "CARGANDO..." : "INGRESAR"}
          </button>

          {/* Link a Registro */}
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <p style={{ color: '#94a3b8', fontSize: '14px' }}>
              ¿No tienes una cuenta?{" "}
              <button
                onClick={() => alert('Ir a registro')}
                style={{
                  color: '#22d3ee',
                  fontWeight: '600',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Regístrate aquí
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}