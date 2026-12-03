import type { ReactNode } from "react";

export type TabItem = { id: string; label: string; content: ReactNode };

// Abas com ARIA completa (tablist/tab/tabpanel + aria-controls):
// o Velino usa esse padrão para saber em qual aba um comentário foi feito.
export function Tabs({
  items,
  active,
  onChange,
  testIdPrefix,
}: {
  items: TabItem[];
  active: string;
  onChange: (id: string) => void;
  testIdPrefix: string;
}) {
  return (
    <div>
      <div role="tablist" aria-label="Abas" className="flex gap-1 border-b border-line">
        {items.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              role="tab"
              id={`${testIdPrefix}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${testIdPrefix}-panel-${item.id}`}
              data-testid={`${testIdPrefix}-tab-${item.id}`}
              onClick={() => onChange(item.id)}
              className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-brand ${
                selected ? "border-brand text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) =>
        item.id === active ? (
          <div
            key={item.id}
            role="tabpanel"
            id={`${testIdPrefix}-panel-${item.id}`}
            aria-labelledby={`${testIdPrefix}-tab-${item.id}`}
            className="pt-4"
          >
            {item.content}
          </div>
        ) : null,
      )}
    </div>
  );
}
