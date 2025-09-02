import React, { useContext } from 'react'
import { UserContext } from '../App'

export default function UserName() {
    const username = useContext(UserContext);

    return (
        <div>{username}</div>
    )
}
