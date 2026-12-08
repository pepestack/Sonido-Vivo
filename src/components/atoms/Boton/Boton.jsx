import { Button } from "react-bootstrap";

export function Boton(props){
    const variante = props.variante ?? 'primary'
    const tipo = props.tipo ?? 'button'
    const disabled = props.disabled ?? false
    const className = props.className ?? ''
    const esNaranja = variante === 'naranja'
    // con href se dibuja como enlace (<a>); externo: abre en otra pestaña sin dar acceso a esta
    const enlaceExterno = props.href && props.externo

    return(
        <Button
            type={props.href ? undefined : tipo}
            href={props.href}
            target={enlaceExterno ? '_blank' : undefined}
            rel={enlaceExterno ? 'noopener noreferrer' : undefined}
            variant={esNaranja ? '' : variante}
            size={props.tamano}
            disabled={disabled}
            className={`${esNaranja ? 'orange-btn' : ''} ${className}`.trim()}
            onClick={props.onClick}
            aria-controls={props.controla}
            aria-expanded={props.expandido}
            aria-label={props.etiquetaAccesible}
            role={props.rol}
            aria-selected={props.seleccionado}
        >
            {props.children}
        </Button>
    )
}

