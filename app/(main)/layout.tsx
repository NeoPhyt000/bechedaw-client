import { ChatWidget } from "@/components/assistant/ChatWidget";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";

type Props = { children: React.ReactNode };

export default function MainLayout({ children }: Props) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <ChatWidget />
    </>
  );
}
