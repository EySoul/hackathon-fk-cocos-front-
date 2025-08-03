import styles from "./news.module.css"
import OneNewsConponent from "./OneNewsConponent"

export default function NewsComponent() {
    return(
        <div>
            <h1 className={styles.news_text}>Новости</h1>
            <div className={styles.news_wrapper}>
                <OneNewsConponent />
                <OneNewsConponent />
                <OneNewsConponent />
            </div>
        </div>
    )
}