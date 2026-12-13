import ideaPhoto from "../assets/INGarena_photos/INGarena-idea.webp";
import missionPhoto from "../assets/INGarena_photos/INGarena-mission.webp";
import resultPhoto from "../assets/INGarena_photos/INGarena-result.webp";
import styles from "./CaseStudy.module.css";

const CASE_STUDIES = {
	"ing-arena": [
		{
			label: "The Idea",
			photo: ideaPhoto,
			paragraphs: [
				"Working behind the scenes at ING Arena gave me a different perspective on the venue. From installing lighting to setting up cables, I became familiar with the work that goes into bringing an event to life.",
				"When I had the opportunity to create a website around a place in Brussels, ING Arena felt like a natural choice. I wanted to translate that personal connection into a digital experience.",
			],
		},
		{
			label: "The Mission",
			photo: missionPhoto,
			paragraphs: [
				"The goal was to create a website that captures the atmosphere of ING Arena while making it easy for visitors to discover upcoming events.",
				"I wanted to give each event category its own visual identity while maintaining a consistent experience throughout the website. At the same time, I challenged myself to deepen my understanding of React and TypeScript.",
			],
		},
		{
			label: "The Result",
			photo: resultPhoto,
			paragraphs: [
				"The final design is built around concentric rings, inspired by the rows of people surrounding a stage. What started as a visual experiment after a feedback session became a recurring element throughout the website.",
				"Each event category has its own accent colour, reflected in the carousel, navigation indicators and background elements. Further down the page, upcoming events unfold through a stacking card interaction built with CSS sticky positioning.",
				"Together, these elements create a visual identity inspired by the arena itself.",
			],
		},
	],
};

export default function CaseStudy({ project }) {
	const chapters = CASE_STUDIES[project.slug];

	if (!chapters) {
		return null;
	}

	return (
		<section className={styles.caseStudy} aria-label="Case study">
			{chapters.map((chapter, index) => {
				const isLast = index === chapters.length - 1;

				return (
					<div
						key={chapter.label}
						className={`${styles.chapter} ${isLast ? styles.lastChapter : ""}`}
					>
						<div className={styles.header}>
							<h2 className={styles.label}>{chapter.label}</h2>
						</div>

						<img
							src={chapter.photo}
							alt={`Photo of the ${project.title} project`}
							className={styles.photo}
							loading="lazy"
							decoding="async"
						/>

						<div className={styles.text}>
							{chapter.paragraphs.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</div>
				);
			})}
		</section>
	);
}
