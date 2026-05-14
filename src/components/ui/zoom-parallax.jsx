'use client';

import { useTransform, motion, useMotionValue } from 'framer-motion';
import { useRef, useEffect } from 'react';

export function ZoomParallax({ images }) {
	const container = useRef(null);
	const progress = useMotionValue(0);

	useEffect(() => {
		const el = container.current;
		if (!el) return;

		const onScroll = () => {
			const rect = el.getBoundingClientRect();
			const scrollableHeight = el.offsetHeight - window.innerHeight;
			if (scrollableHeight <= 0) return;

			const scrolled = -rect.top;
			const p = Math.max(0, Math.min(1, scrolled / scrollableHeight));
			progress.set(p);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const scale4 = useTransform(progress, [0, 1], [1, 4]);
	const scale5 = useTransform(progress, [0, 1], [1, 5]);
	const scale6 = useTransform(progress, [0, 1], [1, 6]);
	const scale8 = useTransform(progress, [0, 1], [1, 8]);
	const scale9 = useTransform(progress, [0, 1], [1, 9]);

	const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

	// Mask stop grows from 0% to 10% as scroll progresses — transparent edges, opaque centre
	const maskStop = useTransform(progress, [0, 0.5, 1], [0, 0, 10]);
	const maskImage = useTransform(
		maskStop,
		v => `linear-gradient(to bottom, transparent, black ${v}%, black ${100 - v}%, transparent)`
	);

	return (
		<div ref={container} className="relative" style={{ height: '400vh', marginTop: '-120px', background: 'transparent' }}>
			<motion.div
				className="sticky top-0 h-screen overflow-hidden bg-transparent"
				style={{ background: 'transparent' }}
				style={{ maskImage, WebkitMaskImage: maskImage }}
			>
				{images.map(({ src, alt }, index) => {
					const scale = scales[index % scales.length];
					return (
						<motion.div
							key={index}
							style={{ scale }}
							className={`absolute top-0 flex h-full w-full items-center justify-center ${index === 1 ? '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]' : ''} ${index === 2 ? '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]' : ''} ${index === 3 ? '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]' : ''} ${index === 4 ? '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]' : ''} ${index === 5 ? '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]' : ''} ${index === 6 ? '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]' : ''}`}
						>
							<div className="relative h-[25vh] w-[25vw]" style={{ background: 'none' }}>
								<img
									src={src || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop'}
									alt={alt || `Parallax image ${index + 1}`}
									className="h-full w-full object-cover"
									style={{ mixBlendMode: 'normal' }}
								/>
							</div>
						</motion.div>
					);
				})}
			</motion.div>
		</div>
	);
}