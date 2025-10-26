'use client';
import { LayoutGrid, Logs, ChevronRight, CircleArrowOutUpRight } from 'lucide-react';
import { useState } from 'react';
import projectsData from '@/projectsData';
import { MagicCard } from "@/components/ui/magic-card"
import { BlurFade } from "@/components/ui/blur-fade";
import Link from 'next/link';


const ProjectsGrid = () => {
    const [isGridView, setIsGridView] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const handleViewChange = (newValue) => {
        // Only trigger animation if the view is actually changing
        if (newValue !== isGridView) {
            setIsVisible(false);
            setTimeout(() => {
                setIsGridView(newValue);
                setIsVisible(true);
            }, 300);
        }
    };

    return (
        <section>
            <BlurFade delay={0.25 * 4} inView>
                <div className='flex justify-between items-center mb-8'>
                    <div className="flex items-center gap-2 w-fit bg-foreground text-background p-2 px-6 rounded-full">
                        <ChevronRight size={28} />
                        <h2 className="text-2xl font-semibold">Projects</h2>
                    </div>
                    <div className='flex gap-3 border p-2 px-4 rounded-full'>
                        <div
                            onClick={() => handleViewChange(true)}
                            className={`p-1 hover:bg-muted rounded-md ${isGridView ? 'bg-muted' : ''}`}>
                            <LayoutGrid size={28} />
                        </div>
                        <div
                            onClick={() => handleViewChange(false)}
                            className={`p-1 hover:bg-muted rounded-md ${!isGridView ? 'bg-muted' : ''}`}>
                            <Logs size={28} />
                        </div>
                    </div>
                </div>
            </BlurFade>

            {/* projects grid */}
            <BlurFade delay={0.25 * 5} inView>
                <div className={`grid ${isGridView ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 lg:grid-cols-2'} gap-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    {projectsData.map((project) => (
                        <MagicCard key={project.id} className="rounded-lg overflow-hidden">
                            <Link href={project.path}>
                                <div className={`p-2 flex ${isGridView ? 'flex-col gap-2' : "flex-row gap-3"}`}>

                                    <div className={`relative border rounded-md overflow-hidden ${isGridView ? 'w-full' : 'w-[240px] min-w-[240px]'}`}>
                                        <div className="aspect-[16/9] relative">
                                            <img src={project.imageUrl} alt={project.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />

                                            <div className="absolute w-full h-full top-0 left-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-[#00000054] backdrop-blur-xs flex gap-3 items-center justify-center rounded-md cursor-pointer">
                                                <CircleArrowOutUpRight size={28} />
                                                <span className='text-xl font-semibold'>View Project</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-md font-semibold truncate">{project.title}</h3>
                                        <p className={`text-xs ${isGridView ? 'line-clamp-3' : 'line-clamp-6'}`}>{project.description}</p>
                                    </div>
                                </div>
                            </Link>
                        </MagicCard>
                    ))}
                </div>
            </BlurFade>
        </section>
    )
};

export default ProjectsGrid;

