import { LuPhone, LuMessageCircle } from "react-icons/lu";
import styles from "@/app/styles/floating.module.css";

export default function FloatingCallBar() {
  return (
    <div className={styles.floatingBar}>
      <a
        href="tel:09122268806"
        className={styles.callButton}
        data-analytics-location="mobile_floating_call"
        aria-label="تماس تلفنی فوری با کمپ طلوع زندگی"
      >
        <LuPhone size={18} aria-hidden="true" />
        <span>تماس فوری</span>
      </a>

      <a
        href="https://wa.me/989122268806"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappButton}
        data-analytics-location="mobile_floating_whatsapp"
        aria-label="گفت‌وگو در واتساپ"
      >
        <LuMessageCircle size={18} aria-hidden="true" />
        <span>واتساپ</span>
      </a>
    </div>
  );
}
