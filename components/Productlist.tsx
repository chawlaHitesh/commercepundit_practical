"use client";
import { useCallback, useEffect, useState } from 'react';
import ProductItem from './ProductItem'
import { ProductItemType } from '@/types/commonType'
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const Productlist = ({ product }: { product: ProductItemType[] }) => {
    const [productData, setProductData] = useState<ProductItemType[]>([])
    const searchParams = useSearchParams()
    const pathname = usePathname()
    const router = useRouter()
    const page = searchParams.get('page') || 1
    useEffect(() => {
        setProductData(product)
    }, [product])
    const handleChange = (e) => {
        setProductData(product.filter((item) => {
            return item.title?.toLowerCase()?.trim()?.includes(e.target.value?.toLowerCase()?.trim())
        }))
    }
    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString())
            params.set(name, value)

            return params.toString()
        },
        [searchParams]
    )
    const handleButton = (key) => {
        console.log({ key })
        if (key === "next") {
            router.push(pathname + '?' + createQueryString('page', String(Number(page) + 1)))
        } else {
            router.push(pathname + '?' + createQueryString('page', String(Number(page) - 1)))
        }
    }
    return <>
        <input onChange={handleChange} className='bg-white text-black' />
        {
            productData?.map((item: ProductItemType) => {
                return <ProductItem {...item} />
            })
        }
        <div className='flex justify-between'>

            <button onClick={() => handleButton("prev")} disabled={Number(page) === 1} style={{ height: "50px", width: "auto", background: "white", color: "black" }}>Previous</button>
            <button onClick={() => handleButton("next")} disabled={productData?.length < 10} style={{ height: "50px", width: "auto", background: "white", color: "black" }}>Next</button>
        </div>
    </>

}

export default Productlist

