import { ReactNode } from "react";

type StatusCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
  bgColor: string;
};

export default function StatusCard({
  title,
  icon,
  value,
  bgColor,
}: StatusCardProps) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-white border border-gray-200 rounded-lg">
      <section className="flex gap-2 items-center">
        <div className="text-gray-500">{icon}</div>
        <p className="text-gray-700">{title}</p>
      </section>
      <section>
        <p className="text-3xl font-semibold text-gray-900">{value}</p>
      </section>
    </div>
  );
}
