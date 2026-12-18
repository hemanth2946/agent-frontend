import { useCollectionList } from "@/hooks/useCollection";
import { testimonialsApi } from "./testimonials.api";

export function useTestimonials(page = 1, admin = false) {
  return useCollectionList(
    "testimonials",
    page,
    () => testimonialsApi[admin ? "adminList" : "list"](page),
    admin,
  );
}
