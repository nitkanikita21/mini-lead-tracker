import { Lead } from "@/types";
import { Badge } from "../ui/badge";

export default function StatusBadge({ status }: { status: Lead["status"] }) {
  if (status == "NEW") {
    return <Badge variant="outline">New</Badge>;
  } else if (status == "CONTACTED") {
    return (
      <Badge variant="default" className="bg-blue-500">
        Contacted
      </Badge>
    );
  } else if (status == "IN_PROGRESS") {
    return (
      <Badge variant="default" className="bg-amber-500">
        In progress
      </Badge>
    );
  } else if (status == "LOST") {
    return (
      <Badge variant="default" className="bg-red-500">
        Lost
      </Badge>
    );
  } else if (status == "WON") {
    return (
      <Badge variant="default" className="bg-green-500">
        Won
      </Badge>
    );
  }
}
