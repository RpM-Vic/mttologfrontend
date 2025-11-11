import styles from "./Fish.module.css"; // Import the CSS module

export const Fish = () => {
  return(<>
    <div className={`${styles.fish} ${styles.fish1}`}>🦈</div>
    <div className={`${styles.fish} ${styles.fish2}`}>🐟</div>
  </>
  )
}
