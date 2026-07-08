import { notFound } from "next/navigation";
import { getChartData } from "@/lib/mock-data";
import { Category } from "@/types";
import { HeroBand } from "@/components/chart/HeroBand";
import { Top10Strip } from "@/components/chart/Top10Strip";
import { ChartTable } from "@/components/chart/ChartTable";
import { Sidebar } from "@/components/chart/Sidebar";

interface ChartPageProps {
  params: {
    category: string;
  };
}

export default function ChartPage({ params }: ChartPageProps) {
  const { category } = params;

  if (category !== "music" && category !== "film") {
    notFound();
  }

  const validCategory = category as Category;
  const chartData = getChartData(validCategory);

  return (
    <div className="flex flex-col">
      <HeroBand category={validCategory} />
      <Top10Strip entries={chartData} category={validCategory} />
      
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_300px]">
          <section className="flex flex-col gap-6">
            <h2 className="font-display text-3xl font-bold text-text">The Index 100</h2>
            <ChartTable entries={chartData} category={validCategory} />
          </section>
          
          <aside>
            <Sidebar entries={chartData} category={validCategory} />
          </aside>
        </div>
      </div>
    </div>
  );
}
