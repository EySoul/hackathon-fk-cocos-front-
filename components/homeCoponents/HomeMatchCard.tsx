import styles from "@/app/main.module.css"

export default function HomeMatchCard(){
    return(
        <div className={styles.card}>
            <div className={styles.data}>32 октября, 27:89</div>
            <div>3 : 0</div>
            <div className={styles.btn}>Забронировать</div>
        </div>
    )
}