import teamphoto from "@/images/teamphoto.png"
import Image from "next/image"
import styles from "@/app/main.module.css"
import HomeMatchCard from "@/components/homeCoponents/HomeMatchCard"
import NewsComponent from "@/components/homeCoponents/news/NewsComponent"


export default function Home() {
  return (
    <div className={styles.main}>
      <Image src={teamphoto} alt="team photo" width={1824} height={1001} />
      <h1 className={styles.h1}>Ближайшие матчи</h1>
      <div className={styles.card_wrapper}>
        <HomeMatchCard />
        <HomeMatchCard />
        <HomeMatchCard /> 
      </div>
      <div className={styles.news_section}>
        <NewsComponent />
      </div>
    </div>
  )
}
