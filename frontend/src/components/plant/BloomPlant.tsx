import { motion, useReducedMotion } from "framer-motion";
import { PLANT_STAGES } from "../../services/plantGrowthService";
import type { PlantStage } from "../../types/plant";

interface BloomPlantProps {
	stage: PlantStage;
	size?: "small" | "medium" | "large";
	animate?: boolean;
}

export function BloomPlant({
	stage,
	size = "medium",
	animate = true,
}: BloomPlantProps) {
	const reduceMotion = useReducedMotion();
	const stageName =
		PLANT_STAGES.find((item) => item.stage === stage)?.name ?? "Seed";
	const dimensions =
		size === "small"
			? "h-36 w-36"
			: size === "large"
				? "h-72 w-72 sm:h-80 sm:w-80"
				: "h-52 w-52 sm:h-60 sm:w-60";
	const leafAnimation =
		reduceMotion || !animate
			? {}
			: {
					initial: { scale: 0, opacity: 0 },
					animate: { scale: 1, opacity: 1 },
					transition: { type: "spring" as const, stiffness: 110, damping: 14 },
				};

	return (
		<svg
			viewBox="0 0 320 320"
			className={dimensions}
			role="img"
			aria-label={`BLOOM plant, ${stageName} stage`}
		>
			<defs>
				<linearGradient id={`pot-${stage}-${size}`} x1="0" y1="0" x2="1" y2="1">
					<stop stopColor="#B69A7F" />
					<stop offset="1" stopColor="#92765C" />
				</linearGradient>
				<linearGradient
					id={`leaf-${stage}-${size}`}
					x1="0"
					y1="0"
					x2="1"
					y2="1"
				>
					<stop stopColor="#8CAF82" />
					<stop offset="1" stopColor="#587F58" />
				</linearGradient>
			</defs>
			<ellipse cx="160" cy="279" rx="96" ry="14" fill="#344F3B" opacity=".08" />
			<path
				d="M105 214h110l-14 61c-3 13-14 22-28 22h-26c-14 0-25-9-28-22z"
				fill={`url(#pot-${stage}-${size})`}
			/>
			<ellipse cx="160" cy="216" rx="57" ry="13" fill="#344F3B" />
			<ellipse cx="160" cy="212" rx="49" ry="9" fill="#5C4938" />
			<path
				d="M113 230c30 8 64 8 94 0l-5 23H118z"
				fill="#A58B70"
				opacity=".38"
			/>

			{stage >= 2 && (
				<motion.path
					d="M160 212C159 184 160 151 159 118"
					fill="none"
					stroke="#5E8059"
					strokeWidth="8"
					strokeLinecap="round"
					{...leafAnimation}
				/>
			)}
			{stage >= 2 && (
				<motion.path
					d="M159 143c-21-7-35-20-43-39 23-1 40 12 43 39Z"
					fill={`url(#leaf-${stage}-${size})`}
					{...leafAnimation}
				/>
			)}
			{stage >= 3 && (
				<motion.path
					d="M160 168c21-8 37-21 43-42-24-1-40 14-43 42Z"
					fill={`url(#leaf-${stage}-${size})`}
					{...leafAnimation}
				/>
			)}
			{stage >= 3 && (
				<motion.path
					d="M159 199c-24-8-43-23-51-47 27-1 46 17 51 47Z"
					fill="#78A071"
					{...leafAnimation}
				/>
			)}
			{stage >= 4 && (
				<>
					<motion.path
						d="M160 131c-17-18-19-38-10-58 17 12 21 31 10 58Z"
						fill="#6F956C"
						{...leafAnimation}
					/>
					<motion.path
						d="M160 183c24-12 42-31 47-55-28 3-44 25-47 55Z"
						fill="#86A67D"
						{...leafAnimation}
					/>
					<motion.path
						d="M158 117c20-8 39-22 46-42-24-2-43 14-46 42Z"
						fill="#6F956C"
						{...leafAnimation}
					/>
				</>
			)}
			{stage >= 2 && stage < 5 && (
				<motion.circle
					cx="159"
					cy="118"
					r="5"
					fill="#A8BFA3"
					{...leafAnimation}
				/>
			)}
			{stage === 5 && (
				<>
					<motion.g {...leafAnimation}>
						<path
							d="M159 112c-20-14-31-34-24-55 21 8 31 28 24 55Z"
							fill="#78A071"
						/>
						<path
							d="M159 112c20-14 32-34 25-55-21 8-32 28-25 55Z"
							fill="#6F956C"
						/>
					</motion.g>
					<motion.g {...leafAnimation}>
						<circle cx="159" cy="58" r="18" fill="#F2D8C8" />
						<circle cx="143" cy="75" r="14" fill="#F7F5EB" />
						<circle cx="175" cy="75" r="14" fill="#F7F5EB" />
						<circle cx="159" cy="76" r="10" fill="#E8C86A" />
						<circle cx="159" cy="58" r="7" fill="#D2A75B" />
					</motion.g>
				</>
			)}
			{stage === 1 && (
				<motion.g {...leafAnimation}>
					<ellipse
						cx="160"
						cy="202"
						rx="17"
						ry="12"
						fill="#A58B70"
						transform="rotate(-8 160 202)"
					/>
					<path
						d="M158 198c5 3 8 7 9 12"
						stroke="#7E654F"
						strokeWidth="2"
						fill="none"
					/>
				</motion.g>
			)}
		</svg>
	);
}
