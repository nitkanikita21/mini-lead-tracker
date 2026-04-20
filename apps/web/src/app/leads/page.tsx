import { Suspense } from "react";
import LeadsTableSection from "@/components/leads/table";
import { Spinner } from "@/components/ui/spinner";

export default function Page() {
  return (
    <Suspense fallback={<Spinner className="m-auto h-8 w-8" />}>
      <LeadsTableSection />
    </Suspense>
  );
}
