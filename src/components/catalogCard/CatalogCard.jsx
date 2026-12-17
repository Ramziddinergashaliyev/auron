import React from 'react'
import './catalogCard.scss'
import { useGetCategoriesQuery } from '../../services/categoryApi'
import { NavLink } from 'react-router-dom'
import pdf from "../../assets/pdf/Auron_Catalog_2026_EN.pdf"

const LANG = 'en'

const CATALOG_URL = '/catalog.pdf'
const CATALOG_FILENAME = 'catalog.pdf'

const TEXT = {
    ru: {
        heading: 'Каталог',
        sub: 'Смазочные материалы, жидкости и автохимия',
        download: 'Скачать каталог',
        error: 'Не удалось загрузить каталог. Обновите страницу.',
    },
    en: {
        heading: 'Catalog',
        sub: 'Lubricants, fluids and automotive care',
        download: 'Download catalog',
        error: 'Could not load the catalog. Refresh the page.',
    },
}

const CatalogCard = () => {
    const { data, isLoading, isError } = useGetCategoriesQuery()
    const t = TEXT[LANG] || TEXT.en

    const categories = [...(data || [])].sort((a, b) => a.sortOrder - b.sortOrder)

    return (
        <section className="catalog container">
            <div className="catalog__inner">
                <div className="catalog__top">
                    <div className="catalog__head">
                        <h2 className="catalog__title">{t.heading}</h2>
                        <p className="catalog__sub">{t.sub}</p>
                    </div>

                    <a
                        className="catalog__btn"
                        href={pdf}
                        target='_blank'
                        rel="noopener noreferrer"
                        download
                    >
                        <span className="catalog__btn-text">{t.download}</span>
                        <span className="catalog__btn-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
                            </svg>
                        </span>
                    </a>
                </div>
               
                {isError && <div className="catalog__error">{t.error}</div>}

                <div className="catalog__grid">
                    {isLoading &&
                        Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="cat-card cat-card--skeleton" />
                        ))}

                    {categories?.slice(0, 5)?.map((cat, i) => {
                        const title = cat.title?.[LANG] || cat.title?.ru
                        return (
                            <NavLink
                                key={cat.id}
                                to={`/categories/${cat.id}`}
                                className="cat-card"
                                style={{ '--i': i }}
                            >
                                <div className="cat-card__media">
                                    {cat.images?.[0] && (
                                        <img src={cat.images[0]} alt={title} loading="lazy" />
                                    )}
                                </div>

                                <div className="cat-card__body">
                                    <h3 className="cat-card__name">{title}</h3>
                                    <span className="cat-card__arrow" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </span>
                                </div>

                                <span className="cat-card__line" aria-hidden="true" />
                            </NavLink>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default CatalogCard