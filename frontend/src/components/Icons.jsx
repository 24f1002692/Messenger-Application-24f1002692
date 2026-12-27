const base = {
    viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round",
    className: "h-[18px] w-[18px]", "aria-hidden": true
}

export const MailIcon = () => (
    <svg {...base}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
    </svg>
);

export const LockIcon = () => (
    <svg {...base}>
        <rect x="4" y="10" width="16" height="10" rx="3" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
);

export const UserIcon = () => (
    <svg {...base}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
    </svg>
);

export const PhoneIcon = () => (
    <svg {...base}>
        <rect x="7" y="2.5" width="10" height="19" rx="3" />
        <path d="M11 18.5h2" />
    </svg>
);