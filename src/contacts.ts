import type { IconType } from "react-icons";
import {
	FaGithub,
	FaInstagram,
	FaLinkedinIn,
	FaTwitter,
	FaWhatsapp,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export const WHATSAPP_NUMBER = "5579981370707";
export const EMAIL = "vinimvarjao@gmail.com";

export const whatsappUrl = (message: string) =>
	`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export interface ContactLink {
	label: string;
	href: string;
	icon: IconType;
}

export const contactLinks = (whatsappMessage: string): ContactLink[] => [
	{
		label: "WhatsApp",
		href: whatsappUrl(whatsappMessage),
		icon: FaWhatsapp,
	},
	{ label: "E-mail", href: `mailto:${EMAIL}`, icon: MdEmail },
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/vinimvarjao/",
		icon: FaLinkedinIn,
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/vinimvarjao/",
		icon: FaInstagram,
	},
	{ label: "Twitter", href: "https://x.com/vinimvarjao", icon: FaTwitter },
	{ label: "GitHub", href: "https://github.com/vinimvarjao", icon: FaGithub },
];

/** mailto links stay in the same tab; everything else opens a new one. */
export const isExternal = (href: string) => !href.startsWith("mailto:");
