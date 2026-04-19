import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout(props: {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}) {
  return (
    <div className="p-1 flex columns-2 flex-nowrap gap-6">
      {props.children}
      {props.sidebar}
      {/*<div className="bg-muted/40 p-6 flex-1 rounded-2xl flex flex-col items-center justify-center">
        <div className="flex flex-row items-center gap-2">
          <Spinner /> Loading...
        </div>
      </div>*/}
    </div>
  );
}
