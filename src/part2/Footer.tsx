import React, { useContext } from 'react'
import { ThemeContext } from './Header';

export default function Footer() {
    const theme = useContext(ThemeContext);
    return (
        <>
            <div>Footer</div>
            <p>Theme: {theme}</p>
        </>
    )
}
