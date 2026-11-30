import { useQuery } from "@tanstack/react-query"
import { fetchSliverChartData, fetchSliverPercentData } from "../query/sliver"

export const useSliverChartData = (dates: string| number, type = 1) => {
  const query = useQuery({
    queryKey: ['sliver-chart', dates, type], queryFn: () => {
      return fetchSliverChartData(dates, type);
    }
  });

  return { ...query };
}

export const useSliverPercent = (dates = 7) => {
  const query = useQuery({
    queryKey: ['sliver-percent', dates], queryFn: () => {
      return fetchSliverPercentData(dates);
    }
  })

  return { ...query }
};