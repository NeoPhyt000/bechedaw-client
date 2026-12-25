import { Navbar } from "@/components/shared/Navbar";

type Props = { children: React.ReactNode };

export default function MainLayout({ children }: Props) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
