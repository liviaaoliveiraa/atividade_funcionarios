import styles from './Card.module.css'

function Card({nome, foto, cargo, dataAdmissao}){

    return (
        <>
        
        <div className={styles.card}>
            <img className={styles["card-image"]} src={foto}></img>
            <h2 className = {styles["card-title"]}>{nome}</h2>
            <p classname = {styles["card-text"]}>{cargo}</p>
            <p className = {styles["card-text"]}>{dataAdmissao}</p>

        </div>
    </>

    )
}
  export default Card