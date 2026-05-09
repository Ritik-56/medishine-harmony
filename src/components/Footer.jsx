import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">AI-powered medication adherence for patients and caretakers.</p>
        </div>
        {[
          { title: "Product", items: ["Features", "Pricing", "Mobile App", "Changelog"] },
          { title: "Company", items: ["About", "Careers", "Press", "Contact"] },
          { title: "Resources", items: ["Help Center", "Privacy", "Terms", "HIPAA"] },
        ].map((c) => (
          <div key={c.title}>
            <h4 className="mb-3 text-sm font-semibold">{c.title}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {c.items.map((i) => <li key={i}><a className="hover:text-foreground" href="#">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MediSync. All rights reserved.
      </div>
    </footer>
  );
}
