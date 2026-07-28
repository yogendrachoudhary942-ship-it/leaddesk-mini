import LeadForm from "@/components/LeadForm";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 500, margin: "0 auto", padding: "48px 24px" }}>
      <h1>Tell us about your project.</h1>
      <p>Share a few details and we&apos;ll follow up with next steps.</p>
      <LeadForm />
    </main>
  );
}
