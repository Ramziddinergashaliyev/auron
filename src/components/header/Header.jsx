import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import logo from "../../assets/icons/logo.png";
import "./header.scss";

const links = [
    { key: "about", href: "/about" },
    { key: "Product", href: "/product" },
    { key: "quality", href: "/quality" },
    { key: "technology", href: "/technology" },
    // { key: "sustainability", href: "/sustainability" },
    { key: "contact", href: "/contact" },
];

const languages = [
    { code: "en", label: "EN" },
    { code: "ru", label: "RU" },
];

export default function Header() {
    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const langRef = useRef(null);

    const currentLang = (i18n.resolvedLanguage || i18n.language || "en")
        .slice(0, 2)
        .toUpperCase();

    const changeLang = (code) => {
        i18n.changeLanguage(code);
        setOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (langRef.current && !langRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="header">
            <div className="header-container container">
                <a href="/" className="header__logo">
                    <img src={logo} alt="Auron" />
                </a>

                <nav className="header__nav">
                    {links.map((item) => (
                        <a key={item.key} href={item.href} className="header__link">
                            {t(`header.${item.key}`)}
                        </a>
                    ))}
                </nav>

                <div className="header__actions">
                    <button className="header__search" aria-label={t("header.search")}>
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="11" cy="11" r="7" />
                            <path d="M20 20l-4-4" />
                        </svg>
                    </button>

                    <div className="header__lang-wrap" ref={langRef}>
                        <button
                            className="header__lang"
                            onClick={() => setOpen((prev) => !prev)}
                        >
                            {currentLang}
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>

                        {open && (
                            <ul className="header__lang-menu">
                                {languages.map((l) => (
                                    <li key={l.code}>
                                        <button onClick={() => changeLang(l.code)}>
                                            {l.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}