
import ContactUs1 from "@/components/contact-1";
import ContactUs2 from "@/components/contact-2";
import ContactTitle from "@/components/contact-title";
import WhatsappButton from "@/components/wa-button";
export default function Contact() {
  return (
    <>
      <main>
        <ContactTitle />
        <ContactUs1 />
        <ContactUs2 />
        <WhatsappButton />
      </main>
    </>
  );
}