import StatusCard from "@/component/ui/StatusCard";

export default function HomePage() {
  return (
    <div>
      <StatusCard icon={null} bgColor="red" title="Failed" value={20} />
    </div>
  );
}
