import React, { useEffect, useState } from 'react'
import "./singleProduct.scss"
import { useParams } from 'react-router-dom'
import { useGetProductByIdQuery } from '../../services/productApi'

const SPECS = [
    { key: 'densityAt15C', method: 'ASTM D1298 / D4052', label: { en: 'Density at 15 °C', ru: 'Плотность при 15 °C' }, unit: { en: 'g/cm³', ru: 'г/см³' } },
    { key: 'kinematicViscosityAt40C', method: 'ASTM D445', label: { en: 'Kinematic viscosity at 40 °C', ru: 'Кинематическая вязкость при 40 °C' }, unit: { en: 'mm²/s', ru: 'мм²/с' } },
    { key: 'kinematicViscosityAt100C', method: 'ASTM D445', label: { en: 'Kinematic viscosity at 100 °C', ru: 'Кинематическая вязкость при 100 °C' }, unit: { en: 'mm²/s', ru: 'мм²/с' } },
    { key: 'viscosityIndex', method: 'ASTM D2270', label: { en: 'Viscosity index (VI)', ru: 'Индекс вязкости (VI)' }, unit: { en: '—', ru: '—' } },
    { key: 'flashPoint', method: 'ASTM D92', label: { en: 'Flash point (open cup)', ru: 'Температура вспышки в открытом тигле' }, unit: { en: '°C', ru: '°C' } },
    { key: 'pourPoint', method: 'ASTM D97', label: { en: 'Pour point', ru: 'Температура застывания' }, unit: { en: '°C', ru: '°C' } },
]

const COLUMNS = {
    en: ['Property', 'Unit', 'Min. guide', 'Max. guide', 'Test method'],
    ru: ['Наименование показателя', 'Ед. изм.', 'Мин. ориентир', 'Макс. ориентир', 'Метод испытания'],
}

const TEXT = {
    en: { loading: 'Loading product…', error: 'Could not load the product.', retry: 'Try again', specs: 'Technical data', standards: 'Specifications', empty: 'Technical data has not been added yet.' },
    ru: { loading: 'Загрузка продукта…', error: 'Не удалось загрузить продукт.', retry: 'Повторить', specs: 'Технические характеристики', standards: 'Спецификации', empty: 'Характеристики пока не добавлены.' },
}

const SingleProduct = () => {
    const { id } = useParams()
    const { data, isLoading, isError, refetch } = useGetProductByIdQuery(id)
    const [active, setActive] = useState(0)

    const lang = 'ru'
    const t = TEXT[lang]
    const tr = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value[lang] || value.en : value)
    const format = (value) => (value && lang === 'ru' ? value.replaceAll('.', ',') : value)

    useEffect(() => {
        setActive(0)
    }, [id])

    if (isLoading) return <div className="product-state">{t.loading}</div>
    if (isError || !data) {
        return (
            <div className="product-state">
                <p>{t.error}</p>
                <button onClick={refetch}>{t.retry}</button>
            </div>
        )
    }

    const specs = SPECS.map((spec) => {
        const [range] = [].concat(data[spec.key] ?? [])
        const [min, max] = String(range ?? '').split(/\s*[–—]\s*|\s+-\s+/)
        return { ...spec, min, max }
    }).filter(({ min }) => min)

    const standards = [].concat(tr(data.specifications) || [])
    const description = tr(data.description)
    const name = tr(data.name)

    return (
        <main className="product container">
            <section className="product__top">
                <div className="product__gallery">
                    <div className="product__volumes">
                        {data.images?.map((image, index) => {
                            const volume = data.volumes?.[index]

                            return (
                                <button
                                    type="button"
                                    key={image}
                                    className={index === active ? 'is-active' : ''}
                                    aria-pressed={index === active}
                                    aria-label={volume || `${name} ${index + 1}`}
                                    title={volume}
                                    onClick={() => setActive(index)}
                                >
                                    <img src={image} alt="" />
                                </button>
                            )
                        })}
                    </div>

                    <div className="product__stage">
                        <img className="product__image" src={data.images?.[active] || data.images?.[0]} alt={name} />
                    </div>
                </div>

                <div className="product__info">
                    <h1>{name}</h1>
                    {description && <p className="product__desc">{description}</p>}

                    {standards.length > 0 && (
                        <>
                            <h2>{t.standards}</h2>
                            <ul className="product__standards">
                                {standards.map((item, index) => <li key={index}>{tr(item)}</li>)}
                            </ul>
                        </>
                    )}
                </div>
            </section>

            <section className="product__specs">
                <h2>{t.specs}</h2>
                {specs.length > 0 ? (
                    <div className="product__table">
                        <table>
                            <thead>
                                <tr>
                                    {COLUMNS[lang].map((title) => <th key={title}>{title}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {specs.map(({ key, label, unit, min, max, method }) => (
                                    <tr key={key}>
                                        <td>{label[lang]}</td>
                                        <td>{unit[lang]}</td>
                                        <td>{format(min)}</td>
                                        <td>{format(max) || '—'}</td>
                                        <td>{method}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p>{t.empty}</p>
                )}
            </section>
        </main>
    )
}

export default SingleProduct