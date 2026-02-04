import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Building2,
  ChefHat,
  UtensilsCrossed
} from "lucide-react";

export default function Home() {
  const roles = [
    {
      title: "Platform Admin",
      description: "Super Admin controls for multi-mall management & payments.",
      href: "/platform",
      icon: <ShieldCheck className="w-8 h-8 mb-4" />,
    },
    {
      title: "Mall Admin",
      description: "Manage food courts, kitchens, and seating areas.",
      href: "/mall",
      icon: <Building2 className="w-8 h-8 mb-4" />,
    },
    {
      title: "Kitchen Dashboard",
      description: "Receive orders, manage menu, and track settlements.",
      href: "/kitchen",
      icon: <ChefHat className="w-8 h-8 mb-4" />,
    },
    {
      title: "Customer View",
      description: "Seat-based ordering experience for visitors.",
      href: "/customer",
      icon: <UtensilsCrossed className="w-8 h-8 mb-4" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-secondary">
      <div className="max-w-5xl w-full animate-fade-in">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Synergeek Eateasy</h1>
          <p className="text-lg text-muted">
            The complete food court management solution
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => (
            <Link
              key={role.href}
              href={role.href}
              className="card flex flex-col items-center text-center hover:border-black transition-colors"
            >
              <div className="p-3 bg-secondary rounded-full mb-4">
                {role.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{role.title}</h3>
              <p className="text-sm text-muted">{role.description}</p>
            </Link>
          ))}
        </div>

        <footer className="mt-16 text-center text-sm text-muted">
          &copy; 2026 Synergeek Eateasy. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
