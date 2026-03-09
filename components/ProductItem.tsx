import { ProductItemType } from '@/types/commonType'
import React from 'react'

const ProductItem = ({ price, title, image }: ProductItemType) => {
    return (
        <div style={{ height: "300px" }}>
            <img src={image} style={{ width: "50%", height: "50%" }} />
            <h3>{title}</h3>
            <h5>{price}</h5>
        </div>
    )
}

export default ProductItem