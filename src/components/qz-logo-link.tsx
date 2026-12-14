import Link from "next/link";
import styles from "./qz-logo-link.module.css";

export function QzLogoLink({ active }: { active: boolean }) {
  return <Link href="/qz-performance" className={styles.link} aria-current={active ? "page" : undefined} aria-label="QZ Performance — poznaj ofertę"><img src="/images/qz-performance-logo.png" alt="QZ Performance" width={1344} height={756}/></Link>;
}