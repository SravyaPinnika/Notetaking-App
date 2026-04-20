import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import Feed from "../components/feed/Feed";
import RightPanel from "../components/layout/RightPanel";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activePriority, setActivePriority] = useState(null);
  const [sortBy, setSortBy] = useState("recent");
  const [filterCategory, setFilterCategory] = useState(null);

  return (
    <>
      <Navbar />

      <main className="pt-24 px-8 grid grid-cols-12 gap-8 max-w-[1600px] mx-auto pb-12">
        <aside className="col-span-3">
          <Sidebar
            activeCategory={activeCategory}
            activePriority={activePriority}
            onCategoryChange={setActiveCategory}
            onPriorityChange={setActivePriority}
          />
        </aside>

        <section className="col-span-6">
          <Feed
            activeCategory={activeCategory}
            activePriority={activePriority}
            sortBy={sortBy}
            filterCategory={filterCategory}
          />
        </section>

        <aside className="col-span-3">
          <RightPanel
            onSortChange={setSortBy}
            onFilterChange={setFilterCategory}
          />
        </aside>
      </main>
    </>
  );
}