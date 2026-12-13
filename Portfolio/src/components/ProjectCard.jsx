import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Tags from "./Tags";
import POSTERS from "../posters";
import styles from "./ProjectCard.module.css";

function GitHubIcon() {
	return (
		<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
			<path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
		</svg>
	);
}

export default function ProjectCard({ project, index }) {
	const externalUrl = project.github_url || project.live_url;
	const cover = POSTERS[project.slug] || project.image;
	const delay = (index % 4) * 0.08;

	return (
		<motion.article
			className={styles.card}
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
		>
			<Link
				to={`/works/${project.slug}`}
				className={styles.cardLink}
				aria-label={`View project ${project.title}`}
			/>

			<div className={styles.media}>
				<div className={styles.cover}>
					{cover && (
						<img
							src={cover}
							alt=""
							className={styles.coverImage}
							loading="lazy"
							decoding="async"
						/>
					)}
				</div>
				<p className={styles.description}>{project.description}</p>
			</div>

			<div className={styles.info}>
				<p className={styles.category}>{project.category}</p>

				{externalUrl && (
					<a
						href={externalUrl}
						target="_blank"
						rel="noreferrer"
						className={styles.pill}
						aria-label={
							project.github_url
								? `GitHub repository of ${project.title}`
								: `Live site of ${project.title}`
						}
					>
						{project.github_url ? (
							<>
								<GitHubIcon />
								GitHub
							</>
						) : (
							<>Live site {"↗"}</>
						)}
					</a>
				)}
			</div>

			<Tags items={project.tools} className={styles.tags} />
		</motion.article>
	);
}
