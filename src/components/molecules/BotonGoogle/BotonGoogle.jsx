import { GoogleLogin } from '@react-oauth/google'
import { Texto } from '../../atoms/Texto/Texto'

// Molécula: separador "o" y el botón oficial de Google (Google Identity Services).
// Solo funciona dentro de un GoogleOAuthProvider (main.jsx lo agrega si hay VITE_GOOGLE_CLIENT_ID).
// onCredencial(credential) recibe el ID token que la API verifica; onError, si Google no lo entrega
export function BotonGoogle(props) {
  return (
    <>
      <div className="d-flex align-items-center gap-2 my-3">
        <hr className="flex-grow-1 m-0" />
        <Texto className="mb-0 small text-secondary">o</Texto>
        <hr className="flex-grow-1 m-0" />
      </div>
      <div className="d-flex justify-content-center">
        <GoogleLogin
          onSuccess={(respuesta) => props.onCredencial(respuesta.credential)}
          onError={props.onError}
          text="continue_with"
          locale="es"
          width={280}
        />
      </div>
    </>
  )
}
