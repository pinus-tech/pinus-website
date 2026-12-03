import Link from "next/link";
import { PUBLIC_NAVIGATION, SOCIAL_LINKS } from "@/lib/config/site";

export default function Footer() {
  return (
    <footer className="bg-blue-main text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
        <div>
          <h2 className="mb-3 text-lg font-bold">PINUS</h2>
          <p className="text-sm text-white/80">Perhimpunan Indonesia NUS</p>
          <p className="mt-3 text-sm text-white/80">
            © {new Date().getFullYear()} PINUS
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-3 text-lg font-bold">Explore</h2>
          <ul className="space-y-2">
            {PUBLIC_NAVIGATION.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg font-bold">Connect</h2>
          <div className="flex flex-wrap gap-4">
            {SOCIAL_LINKS.map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <img src={icon} alt="" className="h-10 w-10" />
              </a>
            ))}
          </div>
        </div>
      </div>
      {/* Account, Participate, Blog, Contact and external-app navigation are paused. */}
    </footer>
  );
}
