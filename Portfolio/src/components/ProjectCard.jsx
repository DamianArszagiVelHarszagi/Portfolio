import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import POSTERS from "../posters";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, index }) {
	const cover = POSTERS[project.slug] || project.image;
	const delay = index % 2 === 1 ? 0.1 : 0;

	return (
		<motion.article
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
		>
			<Link to={`/works/${project.slug}`} className={styles.link}>
				<h2 className={styles.srOnly}>{project.title}</h2>

				<div className={styles.poster}>
					{cover && (
						<img
							src={cover}
							alt=""
							className={styles.posterImage}
							loading="lazy"
							decoding="async"
						/>
					)}
				</div>

				<div className={styles.info}>
					<div>
						<p className={styles.category}>{project.category}</p>
						<p className={styles.description}>{project.description}</p>
					</div>
					<span className={styles.arrow} aria-hidden="true">
						{"→"}
					</span>
				</div>
			</Link>
		</motion.article>
	);
}
