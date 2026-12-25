import { STATUS_LABEL, type ProductStatus } from "@/data/products";

const STYLE: Record<ProductStatus, string> = {
  live: "bg-forest text-white",
  "pre-launch": "bg-sunny text-ink",
  prototype: "bg-coral text-ink",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border border-ink px-3 py-0.5 font-mono text-[11px] font-bold ${STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
