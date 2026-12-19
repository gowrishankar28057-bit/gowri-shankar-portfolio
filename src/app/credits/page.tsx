import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Space imagery credits | Gowri Shankar M" };

export default function Credits() {
  return <div className="credits-page"><Link href="/">Return to portfolio</Link><h1>Space imagery credits</h1><h2>Homepage — Cosmic Cliffs</h2><p>NASA, ESA, CSA, and STScI. James Webb Space Telescope observation of the Carina Nebula’s Cosmic Cliffs.</p><p><a href="https://esawebb.org/images/weic2205a/">Original image and scientific context</a></p><h2>Loading and education — NGC 346</h2><p>NASA, ESA, CSA, STScI, A. Pagan (STScI). James Webb Space Telescope observation of NGC 346.</p><p><a href="https://esawebb.org/images/weic2301a/">Original image and scientific context</a></p><p>Images are used under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0</a>, following <a href="https://esawebb.org/copyright/">ESA/Webb’s image use policy</a>. Cropping, rotation, colour grading and compression were applied to fit the supplied design references. The colours are artistic treatments of genuine astronomical observations.</p><h2>Portrait</h2><p>Photograph supplied by Gowri Shankar M.</p><h2>Typography</h2><p>Inter by Rasmus Andersson and Italiana by Santiago Orozco, licensed under the SIL Open Font License. License files are included with the project.</p></div>;
}
