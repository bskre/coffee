import { Button } from "./ui/button"
import { Users, Grids, Cup, Orders, Settings } from "@/assets/svg"
import { Link, type LinkProps } from "@tanstack/react-router"

type NavItem = {
    to: LinkProps["to"]
    label: string
    icon: React.ComponentType
}

const items: NavItem[] = [
    { to: "/", label: "Обзор", icon: Grids },
    { to: "/menu", label: "Меню", icon: Cup },
    { to: "/orders", label: "Заказы", icon: Orders },
    { to: "/my-order", label: "Мой заказ", icon: Users },
    // { to: "/settings", label: "Настройки", icon: Settings },
]

export const Sidebar = () => {
    return (
        <div className="bg-sidebar min-w-56 min-h-screen px-5 py-6 text-sidebar-foreground">
            <div className="pb-8 text-[30px] font-semibold">Кофе</div>
            <nav className="grid font-normal text-sidebar-foreground/40 gap-y-2 items-start">
                {items.map(({ to, label, icon: Icon }) => (
                    <Button key={label} asChild variant="ghost" className="flex">
                        <Link
                            to={to}
                            activeOptions={{ exact: to === "/" }}
                            activeProps={{ className: "text-sidebar-foreground bg-[#72503C]" }}
                        >
                            <Icon />
                            {label}
                        </Link>
                    </Button>
                ))}
            </nav>
        </div>
    )
}