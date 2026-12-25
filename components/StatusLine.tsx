import { STATUS_LABEL, type Product } from "@/data/products";

export function StatusLine({ product }: { product: Product }) {
  return (
    <p className="text-base text-muted">
      <strong className="font-semibold text-accent">{STATUS_LABEL[product.status]}.</strong> {product.statusNote}
    </p>
  );
}
