import type { Metadata } from "next";
import CvView from "./CvView";

export const metadata: Metadata = {
  title: "CV",
  description:
    "CV de Hamza Benmessaoud : M.Sc. en finance de marché à HEC Montréal, Fonds BNI-HEC Montréal, Banque Nationale, Trans-Canada Capital.",
};

export default function CvPage() {
  return <CvView />;
}
