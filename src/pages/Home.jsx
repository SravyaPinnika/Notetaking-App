import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import Feed from "../components/feed/Feed";
import RightPanel from "../components/layout/RightPanel";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-24 px-8 grid grid-cols-12 gap-8 max-w-[1600px] mx-auto">
        <aside className="col-span-3">
          <Sidebar />
        </aside>

        <section className="col-span-6">
          <Feed />
        </section>

        <aside className="col-span-3">
          <RightPanel />
        </aside>
      </main>
    </>
  );
}