import type { Metadata } from "next";
import { ContactPanel } from "@/components/contact-panel";
import { Footer } from "@/components/footer";

export const metadata: Metadata = { title: "Contact | Gowri Shankar M" };
export default function Contact() { return <><ContactPanel /><Footer /></>; }
