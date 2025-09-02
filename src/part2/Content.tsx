import React, { useContext } from 'react'
import { ThemeContext } from './Header'

export default function Content() {
    const theme = useContext(ThemeContext);
    return (
        <>
            <div>Content</div>
            <div className='cards'>
                <section className={theme}>box1</section>
                <section className={theme}>box2</section>
                <section className={theme}>box3</section>
            </div>
        </>
    )
}
