import Image from "next/image";
import FooterSubscribe from "@/components/footer/FooterSubscribe";
import { footerLegal, footerTagline } from "@/lib/footer-copy";
import { getFooterLinkColumns } from "@/lib/footer";
import { resolveSiteSettings } from "@/lib/cms/resolve-site";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      className={className}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      className={className}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"
      />
    </svg>
  );
}

export default function Footer() {
  const site = resolveSiteSettings();
  const footerLinkColumns = getFooterLinkColumns();
  const socialLinks = [
    site.socialInstagram
      ? {
          id: "instagram",
          href: site.socialInstagram,
          label: "Instagram VCRUISE",
          icon: InstagramIcon,
        }
      : null,
    site.socialFacebook
      ? {
          id: "facebook",
          href: site.socialFacebook,
          label: "Facebook VCRUISE",
          icon: FacebookIcon,
        }
      : null,
  ].filter(Boolean) as Array<{
    id: string;
    href: string;
    label: string;
    icon: typeof InstagramIcon;
  }>;

  return (
    <footer id="footer" className="section-frame">
      <div className="overflow-hidden rounded-shell bg-[color:var(--color-brand)] text-white">
        <div className="container-px mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-8 border-b border-white/15 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
            <div>
              <Image
                src="/VCRUISE.svg"
                alt={site.name}
                width={104}
                height={15}
                className="h-[18px] w-auto"
              />
              <p className="text-caption mt-3 text-white/70">{footerTagline}</p>
              {socialLinks.length > 0 ? (
                <div className="mt-4 flex items-center gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white"
                      >
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <FooterSubscribe />
          </div>

          <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4 lg:py-12">
            {footerLinkColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-body font-semibold text-white">
                  {col.title}
                </h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-caption text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-white/15 py-6 text-caption text-white/55 sm:grid-cols-3 sm:items-center">
            <p className="text-center sm:text-left">{footerLegal.copyright}</p>
            <a
              href={footerLegal.privacy.href}
              className="text-center transition-colors hover:text-white sm:text-center"
            >
              {footerLegal.privacy.label}
            </a>
            <a
              href={footerLegal.terms.href}
              className="text-center transition-colors hover:text-white sm:text-right"
            >
              {footerLegal.terms.label}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
