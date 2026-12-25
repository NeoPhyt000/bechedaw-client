// lucide-react has no brand logos, so these are drawn here.
const icons = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    path: "M14 8.5V6.6c0-.9.2-1.4 1.5-1.4H17V2.1C16.7 2.1 15.7 2 14.6 2 12.2 2 10.5 3.5 10.5 6.200V8.500H8V12h2.500v10H14V12h2.600l.4-3.500H14Z",
  },
  {
    name: "X",
    href: "https://x.com",
    path: "M18.244 2.250h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231 5.451-6.231Zm-1.161 17.520h1.833L7.084 4.126H5.117L17.083 19.770Z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com",
    path: "M22.500 7.200a2.800 2.800 0 0 0-2-2C18.800 4.700 12 4.700 12 4.700s-6.800 0-8.500.5a2.800 2.800 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 4.800 2.800 2.800 0 0 0 2 2c1.700.5 8.500.5 8.500.5s6.800 0 8.500-.5a2.800 2.800 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-4.800ZM9.800 15.300V8.700l5.700 3.300-5.700 3.300Z",
  },
];

export function SocialIcons() {
  return (
    <ul className="flex gap-2">
      {icons.map((icon) => (
        <li key={icon.name}>
          <a
            href={icon.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.name}
            className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-4.5" aria-hidden="true">
              <path d={icon.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
