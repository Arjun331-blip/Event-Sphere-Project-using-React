import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

export function useEventFilters() {
  let [searchParams, setSearchParams] = useSearchParams();
  const isPaidParams = searchParams.get("isPaid");
  const filters = useMemo(() => {
    return {
      format: searchParams.get("format") || "",
      isPaid:
        isPaidParams === "true" ? true : isPaidParams === "false" ? false : "",
      category: searchParams.get("category") || "",
      search: searchParams.get("search") || "",
      city: searchParams.get("city") || "All",
      sort: searchParams.get("sort") || "startDate",
      order: searchParams.get("order") || "asc",
      startDate: searchParams.get("startDate") || null,
      endDate: searchParams.get("endDate") || null,
    };
  }, [searchParams]);

  function updateParams(updates) {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, val]) => {
      if (val !== undefined && val !== "" && val !== null) {
        params.set(key, String(val));
      } else {
        params.delete(key);
      }
    });
    setSearchParams(params);
  }

  function apiQueryString() {
    const params = new URLSearchParams();
    if (filters.format) {
      params.set("format", filters.format);
    }
    if (filters.isPaid !== "") {
      params.set("isPaid", filters.isPaid);
    }
    if (filters.category) {
      params.set("category", filters.category);
    }
    if (filters.search) {
      params.set("search", filters.search);
    }
    if (filters.city !== "All") {
      params.set("city", filters.city);
    }
    if (filters.sort) {
      params.set("sort", filters.sort);
    }
    if (filters.order) {
      params.set("order", filters.order);
    }
    if(filters.startDate){
      params.set("startDate", filters.startDate);
    }
    if(filters.endDate){
      params.set("endDate", filters.endDate);
    }
    return params.toString();
  }

  const hasActiveFilters = useMemo(() => {
    return Boolean(
      filters.search || filters.category || filters.city !== "All" ||
      filters.format ||
        filters.isPaid !== "" ||
        filters.order !== "asc" ||
        filters.sort !== "startDate" ||
        filters.startDate ||
        filters.endDate
    );
  }, [filters]);

  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  return {
    apiQueryString,
    updateParams,
    searchParams,
    filters,
    hasActiveFilters,
    resetFilters,
  };
}
