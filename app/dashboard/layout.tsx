import { Navbar } from "@/components/shared/Navbar";

type Props = { children: React.ReactNode };

export default function DashboardLayout({ children }: Props) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
    </>
  );
}
