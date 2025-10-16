import styles from "../styles/CaninoInfo.module.css"

export default function CaninoInfo({
  nombre,
  edad,
  sexo,
  raza,
  tamaño,
  imagen,
}) {
  return (
    <>
      <div className= {styles.tarjeta}>
        <h2>Nombre: {nombre}</h2>
        <img className= {styles.canino} src={imagen} alt={nombre} />
        <p>Edad: {edad}</p>
        <p>Sexo: {sexo}</p>
        <p>Raza: {raza}</p>
        <p>Tamaño: {tamaño}</p>
      </div>      
    </>
  );
}
