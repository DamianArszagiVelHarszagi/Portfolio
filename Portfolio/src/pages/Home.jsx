import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FeaturedProject from "../components/FeaturedProject";
import HeroTiles from "../components/HeroTiles";
import POSTERS from "../posters";
import styles from "./Home.module.css";

const FEATURED_SLUG = "ing-arena";

const HERO_SLUGS = ["tankcalc", "director-dna", "ing-arena"];

const WORK_COUNT = 3;

const SKILLS = ["React", "Laravel", "Tailwind CSS", "Motion"];

const nameContainer = {
	initial: {},
	animate: { transition: { staggerChildren: 0.045 } },
};

const letterVariant = {
	initial: { opacity: 0, y: -22, x: -10 },
	animate: {
		opacity: 1,
		y: 0,
		x: 0,
		transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
	},
};

const fadeUp = {
	initial: { opacity: 0, y: 22 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] },
};

const reveal = {
	initial: { opacity: 0, y: 30 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, amount: 0.3 },
	transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
};

function letters(word) {
	return word.split("").map((letter, i) => (
		<motion.span key={i} className={styles.letter} variants={letterVariant}>
			{letter}
		</motion.span>
	));
}

export default function Home() {
	const [projects, setProjects] = useState(null);

	useEffect(() => {
		fetch(`${import.meta.env.VITE_API_URL}/api/projects`)
			.then((res) => res.json())
			.then((json) =>
				setProjects(json.data.map((p) => ({ ...p, poster: POSTERS[p.slug] }))),
			)
			.catch(() => setProjects([]));
	}, []);

	let featured = null;
	let heroProjects = null;
	let workProjects = null;

	if (projects) {
		featured = projects.find((p) => p.slug === FEATURED_SLUG);
		heroProjects = HERO_SLUGS.map((slug) =>
			projects.find((p) => p.slug === slug),
		);
		const otherProjects = projects.filter((p) => p.slug !== FEATURED_SLUG);
		workProjects = otherProjects.slice(0, WORK_COUNT);
	}

	return (
		<>
			<title>Damian Arszagi | Web Developer Portfolio</title>
			<meta
				name="description"
				content="Portfolio of Damian Arszagi, web developer and designer in Brussels and final-year Multimedia & Creative Technology student."
			/>

			<section className={styles.hero}>
				<div className={styles.intro}>
					<motion.h1
						className={styles.name}
						variants={nameContainer}
						initial="initial"
						animate="animate"
					>
						{letters("DAMIAN")}
						<br />
						{letters("ARSZAGI")}
					</motion.h1>

					<motion.p className={styles.role} {...fadeUp}>
						Web developer, based in Brussels
					</motion.p>
				</div>

				<div className={styles.tiles}>
					<HeroTiles projects={heroProjects} />
				</div>

				<motion.a href="#featured" className={styles.scrollLink} {...fadeUp}>
					Featured project <span>{"↓"}</span>
				</motion.a>
			</section>

			<FeaturedProject project={featured} className={styles.section} />

			<section className={styles.section}>
				<h2 className={styles.sectionLabel}>About</h2>
				<motion.p className={styles.aboutText} {...reveal}>
					I'm a final-year Multimedia & Creative Technology student at Erasmus
					University College Brussels. I build for the web because I like seeing
					an idea turn into something people can click, scroll and use. I care
					about how it looks and just as much about what happens behind it, and
					my goal is to become a developer who can carry a product from first
					sketch to launch. Off screen: football, boxing and making videos.
				</motion.p>
			</section>

			<section className={styles.section}>
				<h2 className={styles.sectionLabel}>Skills</h2>
				<motion.ul className={styles.skills} {...reveal}>
					{SKILLS.map((skill) => (
						<li key={skill} className={styles.skill}>
							{skill}
						</li>
					))}
				</motion.ul>
			</section>

			<section className={styles.section}>
				<h2 className={styles.sectionLabel}>Work</h2>
				{workProjects && (
					<motion.ul className={styles.work} {...reveal}>
						{workProjects.map((project) => (
							<li key={project.slug} className={styles.workItem}>
								<Link
									to={`/works/${project.slug}`}
									className={styles.workLink}
									aria-label={project.title}
								>
									<div className={styles.workCover}>
										<img
											src={project.poster || project.image}
											alt=""
											className={styles.workImage}
											loading="lazy"
											decoding="async"
										/>
									</div>
								</Link>
							</li>
						))}
					</motion.ul>
				)}
				<Link to="/works" className={styles.allWork}>
					All work <span>{"→"}</span>
				</Link>
			</section>
		</>
	);
}
