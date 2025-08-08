import React from 'react'
import image from '../src/assets/banner.jpg'

const Banner = () => {
    return (
        <>
            <div className="banner">
                <div className="container">
                    <div className="banner-img">
                        <img className='img-fluid' src={image} alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner