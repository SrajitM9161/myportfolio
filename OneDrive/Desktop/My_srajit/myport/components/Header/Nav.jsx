"use client"
import Link from "next/link"

const Links=[
  {
    name: "home",
    path: "/#home"
  },
  {
    name: "about",
    path: "/#about"
  },
  {
    name: "experience",
    path: "/#experience"
  },
  {
    name: "projects",
    path: "/#projects"
  },
  {
    name: "skills",
    path: "/#skills"
  }
]

const Nav = () => {
  return (
    <div className="flex gap-8">
      {Links.map((link, index) => {
        return (
          <Link href={link.path} key={index} className="capitalize font-medium hover:text-accent transition-all">
            {link.name}
          </Link>
        )
      })}
    </div>
  )
}

export default Nav
