import styles from "./news.module.css"
import OneNewsConponent from "./OneNewsConponent"

export default function NewsComponent() {
    return(
        <div>
            <div className={styles.news_text}>Новости</div>
            <div className={styles.news_wrapper}>
                <OneNewsConponent />
                <OneNewsConponent />
                <OneNewsConponent />
            </div>
        </div>
    )
}