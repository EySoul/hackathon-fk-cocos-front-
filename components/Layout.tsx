import Image from "next/image";
import img from "@/images/logo.png"
import styles from "@/components/layout.module.css"

export default function Layout() {
    return (
        <>
          <nav className={styles.nav}>
                <li className={styles.img}><Image src={img}  alt="" width={95} height={72}/></li>
                <li>Новости</li>
                <li>Команда</li>
                <li>Матчи</li>
                <li>Магазин</li>
                <li>Информация</li>
                <li>Контакная<br />Информация</li>
            </nav>
        </>
          
    )
}