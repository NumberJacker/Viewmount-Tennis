export default function MembershipPage() {
  return (
    <>
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">
          Returning Member Registration
        </h1>

        <p className="mb-6">
          Please complete the form below to register
          for your membership at Viewmount Park Tennis Club.
        </p>

        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSdw2q7xw8fpkr3xS4393z8GS3wxJnhqsaAyppgePDg8KMz6-Q/viewform?embedded=true"
          width="100%"
          height="1691"
          title="Returning Member Registration"
          className="w-full border-0"
        />

      </main>
    </>
  );
}
