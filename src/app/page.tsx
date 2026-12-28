import React, { Suspense } from "react";
import { connection } from "next/server";
import { getPortfolioData } from "@/lib/portfolio-store";
import { PortfolioClient } from "@/components/PortfolioClient";
import { PortfolioSkeleton } from "@/components/PortfolioSkeleton";

async function DynamicPortfolio() {
  await connection();
  const data = await getPortfolioData();
  return <PortfolioClient data={data} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<PortfolioSkeleton />}>
      <DynamicPortfolio />
    </Suspense>
  );
}
