/**
 * Bölüm başlığı: Caslon Display başlık + isteğe bağlı italik açıklama.
 * Doğru heading hiyerarşisi için <h2> kullanır.
 */
export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-10">
      <h2 className="font-serif text-[2.25rem] font-normal leading-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-[36rem] text-[1.0625rem] italic leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </header>
  );
}

/** Tüm bölümler için ortak sarmalayıcı: üstte ince ayraç, eşit dikey boşluk. */
export function Section({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-border py-16 first:border-t-0"
    >
      {children}
    </section>
  );
}

/** Sol sütunda tarih/etiket, sağda içerik olan CV satırı. */
export const rowGrid = "grid gap-x-10 gap-y-2 sm:grid-cols-[9rem_1fr]";

/** Durum notu (ör. "Geliştirme aşamasında"): italik, vurgu renginde. */
export const statusNote = "text-base italic text-accent";
