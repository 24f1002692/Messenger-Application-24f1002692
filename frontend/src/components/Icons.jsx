function Icon({ children, className = "h-5 w-5" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill="none"
            stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
        >
            { children }
        </svg>
    );
}

/ * FORM FIELDS * /

export const MailIcon = (props) => {
    return (
        <Icon {...props}>
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <path d="m4 7 8 6 8-6" />
        </Icon>
    );
}

export const LockIcon = (props) => {
    return (
        <Icon {...props}>
            <rect x="4" y="10" width="16" height="10" rx="3" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </Icon>
    );
}

export const UserIcon = (props) => {
    return (
        <Icon {...props}>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20a8 8 0 0 1 16 0" />
        </Icon>
    );
}

export const PhoneIcon = (props) => {
    return (
        <Icon {...props}>
            <rect x="7" y="2.5" width="10" height="19" rx="3" />
            <path d="M11 18.5h2" />
        </Icon>
    );
}

/* Actions */

export const SearchIcon = (props) => {
    return (
        <Icon {...props}>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.4-4.4" />
        </Icon>
    );
}

export const AddContactIcon = (props) => {
    return (
        <Icon {...props}>
            <circle cx="9" cy="8" r="4" />
            <path d="M2 20a7 7 0 0 1 14 0M19 8v6M16 11h6" />
        </Icon>
    );
}

export const NewChatIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M12 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M18 3l3 3-9 9H9v-3z" />
        </Icon>
    );
}

export const MoreIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M12 6h.01M12 12h.01M12 18h.01" strokeWidth="3" />
        </Icon>
    );
}

export const LogoutIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9" />
        </Icon>
    );
}

/* Navigation */

export const ChatsIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.8A8 8 0 1 1 21 12z" />
        </Icon>
    );
}

export const CallIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </Icon>
    );
}

export const StatusIcon = (props) => {
    return (
        <Icon {...props}>
            <circle cx="12" cy="12" r="9" strokeDasharray="10 4" />
            <circle cx="12" cy="12" r="3" />
        </Icon>
    );
}

export const ChannelIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M4 10v4h3l9 5V5l-9 5H4zM19 9a4 4 0 0 1 0 6" />
        </Icon>
    );
}

export const ArchiveIcon = (props) => {
    return (
        <Icon {...props}>
            <path d="M3 5h18v4H3zM5 9v10h14V9M10 13h4" />
        </Icon>
    );
}

export const KeyIcon = () => {
    return (
        <Icon>
            <circle cx="8" cy="12" r="4" />
            <path d="M12 12h9M18 12v3" />
        </Icon>
    );
}

export const BellIcon = () => <Icon><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" /></Icon>;
export const HelpIcon = () => <Icon><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01" /></Icon>;
export const BackIcon = () => <Icon><path d="M19 12H5M11 6l-6 6 6 6" /></Icon>;
export const PencilIcon = () => <Icon><path d="M4 20l1-4L16 5l3 3L8 19z" /></Icon>;
export const CopyIcon = () => <Icon><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></Icon>;
export const CloseIcon = () => <Icon><path d="M6 6l12 12M18 6L6 18" /></Icon>;

export const ChevronDownIcon = () => <Icon><path d="M6 9l6 6 6-6" /></Icon>;
export const CheckIcon = () => <Icon><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>;

export const TrashIcon = () => <Icon><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" /></Icon>;
export const ChevronRightIcon = () => <Icon><path d="M9 6l6 6-6 6" /></Icon>;