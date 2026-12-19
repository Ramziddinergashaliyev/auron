// import React from 'react'
// import { Link, useParams } from 'react-router-dom'
// import './singleCatalog.scss'
// import { useGetCategoriesByIdQuery } from '../../services/categoryApi'

// const LANG = 'ru'

// const SingleCatalog = () => {
//     const { id } = useParams()
//     const { data } = useGetCategoriesByIdQuery(id)

//     return (
//         <section className="sc container">
//             <div className="sc__inner">
//                 <header className="sc__head">
//                     <h1 className="sc__title">{data?.title?.[LANG]}</h1>
//                 </header>

//                 <div className="sc__grid">
//                     {data?.products?.map((p, i) => (
//                         <article key={p.id} className="sc-card" style={{ '--i': i }}>
//                             <div className="sc-card__media">
//                                 <img src={p.images?.[0]} alt={p.name?.[LANG]} loading="lazy" />
//                             </div>

//                             <h3 className="sc-card__name">{p.name?.[LANG]}</h3>

//                             <Link to={`/singleProduct/${p.id}`} className="sc-card__btn">
//                                 <span>Details</span>
//                                 <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//                                     <path d="M5 12h14M13 6l6 6-6 6" />
//                                 </svg>
//                             </Link>
//                         </article>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default SingleCatalog

import React from 'react'
import { Link, useParams } from 'react-router-dom'
import './singleCatalog.scss'
import { useGetCategoriesByIdQuery } from '../../services/categoryApi'

const LANG = 'ru'

const SingleCatalog = () => {
    const { id } = useParams()
    const { data } = useGetCategoriesByIdQuery(id)

    return (
        <section className="sc container">
            <div className="sc__inner">
                <header className="sc__head">
                    <h1 className="sc__title">{data?.title?.[LANG]}</h1>
                </header>

                <div className="sc__grid">
                    {data?.products?.map((p, i) => {
                        const imgIndex = p.images?.length > 1 ? 1 : 0

                        return (
                            <article key={p.id} className="sc-card" style={{ '--i': i }}>
                                <div className="sc-card__media">
                                    <img src={p.images?.[imgIndex]} alt={p.name?.[LANG]} loading="lazy" />
                                </div>

                                <h3 className="sc-card__name">{p.name?.[LANG]}</h3>

                                <Link to={`/singleProduct/${p.id}`} className="sc-card__btn">
                                    <span>Details</span>
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </Link>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default SingleCatalog