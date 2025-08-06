import React from 'react'
import { Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
        <ul>
            <li>
                Home
            </li>
            <li>
                Create
            </li>
            <li>
                About
            </li>
        </ul>

        <Outlet/>
    </>
  )
}
