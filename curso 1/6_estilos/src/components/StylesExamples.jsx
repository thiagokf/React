import React from 'react';
import styles from "./StylesExemples.module.css";

const StylesExamples = () => {
    // inline
    const inlineStyle ={
        color: "blue",
        fontSize: "20px"
    }
  return (
    <div>
        <h2 style={inlineStyle}>Estilos</h2>

        {/* css modulos (usa objetos, nao classes)*/}
        <p className={styles.text}>meu css modulos</p>
    </div>
  )
}

export default StylesExamples