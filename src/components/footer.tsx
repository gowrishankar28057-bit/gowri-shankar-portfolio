import { personal } from "@/config/personal";
import Link from "next/link";

export function Footer() { return <footer className="site-footer"><span>© {new Date().getFullYear()} {personal.name}</span><div className="footer-links"><Link href="/credits">Space imagery credits</Link><Link href="/">Home</Link></div></footer>; }
