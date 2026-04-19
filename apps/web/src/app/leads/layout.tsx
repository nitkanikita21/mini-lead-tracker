import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout(props: { children: React.ReactNode }) {
  return (
    <div className="p-1 flex flex-1 gap-6">
      <div className="flex-1">{props.children}</div>
    </div>
  );
}
