import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { createClient } from "@/lib/supabase/server";
import { TableKit } from "@tiptap/extension-table";

export default async function About() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pages")
    .select("content")
    .eq("slug", "about")
    .single();

  if (error) {
    console.error("Error loading About page:", error);

    return (
      <main className="page-content">
        <h1>About Viewmount Tennis</h1>
        <p>Unable to load page content.</p>
      </main>
    );
  }

  const html = generateHTML(data.content, [StarterKit, Image, TableKit]);

  
  return (
    <main className="page-content">
      <div dangerouslySetInnerHTML={{ __html: html }} />

      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Find Us
        </h2>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.1467401023087!2d-79.43990202432416!3d43.70749947109963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b33bb2e956413%3A0x64e2331a89958cf!2sViewmount%20Park%20Tennis%20Club!5e0!3m2!1sen!2sca!4v1796966134452!5m2!1sen!2sca"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Viewmount Park Tennis Club Location"
        />
      </section>
    </main>
  );

}