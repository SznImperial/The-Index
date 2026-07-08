import { notFound } from "next/navigation";
import { getChartData } from "@/lib/mock-data";
import { Category } from "@/types";
import { EntryHero } from "@/components/detail/EntryHero";
import { RankHistoryChart } from "@/components/detail/RankHistoryChart";
import { MomentumWaveform } from "@/components/detail/MomentumWaveform";
import { WhyTrending } from "@/components/detail/WhyTrending";
import { CategoryStatCard } from "@/components/detail/CategoryStatCard";

interface DetailPageProps {
  params: {
    category: string;
    id: string;
  };
}

export default function DetailPage({ params }: DetailPageProps) {
  const { category, id } = params;

  if (category !== "music" && category !== "film") {
    notFound();
  }

  const validCategory = category as Category;
  const chartData = getChartData(validCategory);
  const entry = chartData.find(e => e.id === id);

  if (!entry) {
    notFound();
  }

  return (
    <div className="flex flex-col pb-20">
      <EntryHero entry={entry} />
      
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_350px]">
          <div className="flex flex-col gap-12">
            <MomentumWaveform entry={entry} />
            <RankHistoryChart history={entry.rankHistory} />
          </div>
          
          <aside className="flex flex-col gap-8">
            <WhyTrending entry={entry} />
            <CategoryStatCard entry={entry} />
          </aside>
        </div>
      </div>
    </div>
  );
}
