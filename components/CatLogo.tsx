export default function CatLogo({ size = 44 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={(size * 40) / 44}
            viewBox="0 0 44 40"
            aria-hidden="true"
            className="text-ink"
        >
            <path
                d="M6 3 L16 12 Q22 10 28 12 L38 3 L39.5 22 Q39.5 37 22 37 Q4.5 37 4.5 22 Z"
                fill="currentColor"
            />
            <circle cx="15.5" cy="23" r="2.3" fill="#fff" />
            <circle cx="28.5" cy="23" r="2.3" fill="#fff" />
            <path
                d="M19.5 28.5 q2.5 2.2 5 0"
                stroke="#fff"
                strokeWidth="1.7"
                fill="none"
                strokeLinecap="round"
            />
        </svg>
    );
}