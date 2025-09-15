import Link from "next/link";


type Props = {
    href: string;
    title: string;
    desc?: string;
};

export default function NavTile({ href, title, desc }: Props) {
    return (
        <Link
            href={href}
            className="block rounded-2xl border p-5 shadow-sm hover:shadow-md focus:ring-2 focus:ring-offset-2 transition"
        >
            <h3 className="text-lg font-semibold">{title}</h3>
            {desc ? <p className="mt-1 text-sm text-gray-600">{desc}</p> : null}
        </Link>
    );
}