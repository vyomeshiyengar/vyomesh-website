import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

interface ActionLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}

const variantClassMap: Record<Variant, string> = {
  primary: "button-base button-primary",
  secondary: "button-base button-secondary",
  ghost: "button-base button-ghost",
};

export default function ActionLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: ActionLinkProps) {
  const classes = `${variantClassMap[variant]} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
