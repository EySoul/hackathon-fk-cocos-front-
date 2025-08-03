import Image from "next/image";
import img from "@/images/news1.png"
import styles from "./news.module.css"

export default function OneNewsConponent() {
    return(
        <div className={styles.news_box}>
            <Image src={img} alt="image of news" width={400} height={352} />
            <div> ОН ПОПАЛ</div>
        </div>
    )
}