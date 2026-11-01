/* One script tag, so a page can say what it is without hand-rolling the markup each time.
   Server-rendered: a crawler that does not run scripts still has to see it. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
