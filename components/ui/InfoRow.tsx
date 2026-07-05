interface Props {
  label: string;
  value: string;
}

export default function InfoRow({ label, value }: Props) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-slate-500">{label}</span>

      <span className="font-semibold text-slate-800">{value}</span>
    </div>
  );
}
