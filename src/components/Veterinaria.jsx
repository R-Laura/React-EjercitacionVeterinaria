import CaninoInfo from "../components/CaninoInfo.jsx";
import styles from "../styles/Veterinaria.module.css"

const Caninos = [
  {
    id: 1,
    nombre: "Firulais",
    edad: 3 + " Años Humanos",
    sexo: "Macho",
    raza: "pastor aleman",
    tamaño: "grande",
    imagen:
      "https://perros.neocities.org/IMAGENES/pastor_aleman.jpeg",
  },

  {
    id: 2,
    nombre: "Maya",
    edad: 4 + " Años Humanos",
    sexo: "Hembra",
    raza: "pug",
    tamaño: "chico",
    imagen:
      "https://www.pugpartners.com/wp-content/uploads/2025/02/IMG_3516-e1741391788209-256x256.jpeg",
  },

  {
    id: 3,
    nombre: "Pipo",
    edad: 5 + " Años Humanos",
    sexo: "Macho",
    raza: "pastor",
    tamaño: "mediano",
    imagen:
      "https://styles.redditmedia.com/t5_2uuap/styles/communityIcon_cf0ezcb71ii41.png",
  },

  {
    id: 4,
    nombre: "pacha",
    edad: 4 + " Años Humanos",
    sexo: "Hembra",
    raza: "pastor",
    tamaño: "chico",
    imagen: "https://media.doitcenter.com.pa/media/catalog/product/5/2/528p001_3_uwb53jfx7dicmehd.jpg?quality=85&fit=bounds&height=&width=256&auto=webp&format=pjpg",
  },

  {
    id: 5,
    nombre: "Tara",
    edad: 8 + " Años Humanos",
    sexo: "Hembra",
    raza: "Pitbull",
    tamaño: "grande",
    imagen:
      "https://media.elobservador.com.uy/p/3caf1697cde80776a95e5b5954fece28/adjuntos/362/imagenes/100/483/0100483970/256x256/smart/1713799710776webp.webp",
  },
];

export default function Veterinaria() {
  return (
    <>
      <h1 className= {styles.title}>Clientes caninos de Veterinaria</h1>
      <ul className={styles.list}>
        {Caninos.map((canino) => (
          <li key={canino.id}>
            <CaninoInfo {...canino} />
          </li>
        ))}
      </ul>
    </>
  );
}
