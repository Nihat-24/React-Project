import React from 'react'
import './css/Course.css'

function Course({ course }) {
    const { id, title, description, price, link, image } = course;
    return (
        <div className='course'>
            <div>
                <img
                    src={image}
                    width={250}
                    height={170}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                />
                <h4>{title}</h4>
                <h5>{description}</h5>
                <h3>₺{price}</h3>
                <a href={link}>Buy Now</a>
            </div>
        </div>
    )
}

export default React.memo(Course)