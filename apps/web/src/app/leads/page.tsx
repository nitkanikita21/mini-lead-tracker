import LeadsTableSection from "@/components/leads/table";
import { Spinner } from "@/components/ui/spinner";
import { Loader } from "lucide-react";

export default function Page() {
  return (
    <div className="p-3 flex columns-2 flex-nowrap gap-6">
      <LeadsTableSection className="w-2/3" />
      <div className="bg-muted/40 p-6 flex-1 rounded-2xl flex flex-col items-center justify-center">
        <div className="flex flex-row items-center gap-2">
          <Spinner /> Loading...
        </div>
      </div>
    </div>
  );
}
