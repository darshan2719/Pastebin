export async function getServerSideProps({ params }) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/pastes/${params.id}`
  );

  if (!res.ok) {
    return { notFound: true };
  }

  const data = await res.json();
  return { props: { content: data.content } };
}

export default function PasteView({ content }) {
  return (
    <pre style={{ padding: 20, whiteSpace: "pre-wrap" }}>
      {content}
    </pre>
  );
}
