import { LoaderIcon } from "./LoaderIcon";
import styles from "./Loader.module.css"; // Import the CSS module

interface LoaderProps {
  text?: string;
}

export const Loader = ({ text }: LoaderProps) => {
  return (
    <span>
      {text}
      <span className={styles.loaderIcon}>
        <LoaderIcon />
      </span>
    </span>
  );
};