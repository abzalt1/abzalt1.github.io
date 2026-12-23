import Link from 'next/link';
import type { Project } from '@/data/projects';

// Link to a case: one screenshot, the name and, optionally, the description.
export default function ProjectTile({ project, href, withText = false }: { project: Project; href: string; withText?: boolean }) {
    const { name, category, description, shots } = project;
    return (
        <Link href={href} className="sheet group block p-3 md:p-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export: next/image adds nothing here */}
            <img src={`/shots${shots[0].src}`} alt={`${name}: ${category}`} width={1900} height={1063} loading="lazy" className="w-full aspect-video object-cover object-top rounded-lg shadow-[0_0_0_1px_#00000014]" />
            <span className="block px-1.5 pt-4 pb-1.5">
                <span className="label">{category}</span>
                <span className="block mt-1 text-[22px] leading-tight font-bold tracking-[-0.018em] group-hover:text-blue transition-colors">{name}</span>
                {withText && <span className="block mt-2.5">{description}</span>}
            </span>
        </Link>
    );
}
