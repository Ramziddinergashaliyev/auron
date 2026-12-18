import React, { useEffect, useState } from 'react'
import "./singleProduct.scss"
import { useParams } from 'react-router-dom'
import { useGetProductByIdQuery } from '../../services/productApi'

const SPECS = [
    { key: 'viscosityClass', label: { en: 'Viscosity class', ru: 'Класс вязкости' } },
    { key: 'kinematicViscosityAt40C', label: { en: 'Kinematic viscosity at 40 °C', ru: 'Кинематическая вязкость при 40 °C' }, unit: 'mm²/s' },
    { key: 'kinematicViscosityAt100C', label: { en: 'Kinematic viscosity at 100 °C', ru: 'Кинематическая вязкость при 100 °C' }, unit: 'mm²/s' },
    { key: 'viscosityIndex', label: { en: 'Viscosity index', ru: 'Индекс вязкости' } },
    { key: 'densityAt15C', label: { en: 'Density at 15 °C', ru: 'Плотность при 15 °C' } },
    { key: 'flashPoint', label: { en: 'Flash point', ru: 'Температура вспышки' }, unit: '°C' },
    { key: 'pourPoint', label: { en: 'Pour point', ru: 'Температура застывания' }, unit: '°C' },
    { key: 'baseNumber', label: { en: 'Base number', ru: 'Щелочное число' }, unit: 'mg KOH/g' },
]

const TEXT = {
    en: { loading: 'Loading product…', error: 'Could not load the product.', retry: 'Try again', volume: 'Volume', specs: 'Technical data', standards: 'Specifications', empty: 'Technical data has not been added yet.' },
    ru: { loading: 'Загрузка продукта…', error: 'Не удалось загрузить продукт.', retry: 'Повторить', volume: 'Объём', specs: 'Технические характеристики', standards: 'Спецификации', empty: 'Характеристики пока не добавлены.' },
}

const SingleProduct = () => {
    const { id } = useParams()
    const { data, isLoading, isError, refetch } = useGetProductByIdQuery(id)
    const [active, setActive] = useState(0)

    const lang = 'en'
    const t = TEXT[lang]
    const tr = (value) => (value && typeof value === 'object' ? value[lang] || value.en : value)

    useEffect(() => setActive(0), [id])

    if (isLoading) return <div className="product-state">{t.loading}</div>
    if (isError || !data) {
        return (
            <div className="product-state">
                <p>{t.error}</p>
                <button onClick={refetch}>{t.retry}</button>
            </div>
        )
    }

    const specs = SPECS.filter(({ key }) => data[key] !== null && data[key] !== undefined && data[key] !== '')
    const raw = tr(data.specifications)
    const standards = Array.isArray(raw) ? raw : raw ? [raw] : []
    const description = tr(data.description)

    return (
        <main className="product container">
            <section className="product__top">
                <div className="product__stage">
                    <img src={data.images?.[active] || data.images?.[0]} alt={tr(data.name)} />
                </div>

                <div className="product__info">
                    <h1>{tr(data.name)}</h1>
                    {description && <p className="product__desc">{description}</p>}

                    <h2>{t.volume}</h2>
                    <div className="product__volumes">
                        {data.volumes?.map((volume, index) => (
                            <button
                                key={volume}
                                className={index === active ? 'is-active' : ''}
                                aria-pressed={index === active}
                                onClick={() => setActive(index)}
                            >
                                {data.images?.[index] && <img src={data.images[index]} alt="" />}
                                {/* <span>{volume}</span> */}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="product__specs">
                <h2>{t.specs}</h2>
                {specs.length > 0 ? (
                    <dl>
                        {specs.map(({ key, label, unit }) => (
                            <div key={key}>
                                <dt>{label[lang]}</dt>
                                <dd>{data[key]} {unit}</dd>
                            </div>
                        ))}
                    </dl>
                ) : (
                    <p>{t.empty}</p>
                )}

                {standards.length > 0 && (
                    <>
                        <h2>{t.standards}</h2>
                        <ul>
                            {standards.map((item, index) => <li key={index}>{tr(item)}</li>)}
                        </ul>
                    </>
                )}
            </section>
        </main>
    )
}

export default SingleProduct