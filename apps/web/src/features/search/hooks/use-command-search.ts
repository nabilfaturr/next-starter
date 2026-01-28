import { useQuery } from "@tanstack/react-query";
import { searchGlobalAction } from "../services/search-actions";
import { useDebounce } from "use-debounce";

export const useCommandSearch = (query: string) => {
  const [debouncedQuery] = useDebounce(query, 300);

  return useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: () => searchGlobalAction(debouncedQuery),
    enabled: debouncedQuery.length > 0,
  });
};
