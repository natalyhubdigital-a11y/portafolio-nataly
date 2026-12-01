import { Contact } from "@/components/contact";
import { SiteFrame } from "@/components/site-frame";
import { hub } from "@/content/hub";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(hub.contact.meta.title, hub.contact.meta.description, "/contacto");

export default function ContactoPage() {
  return (
    <SiteFrame>
      <div className="pt-16 md:pt-20">
        <Contact headingLevel="h1" />
      </div>
    </SiteFrame>
  );
}
