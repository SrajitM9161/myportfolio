"use client";

import { Sheet,SheetContent,SheetTrigger } from "../ui/sheet";
import Link from "next/link";
import{CiMenuFries} from "react-icons/ci"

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
const Mobilenav = () => {
  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-accent"/>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <div className="mt-32 mb-40 text-center text-2xl">
            <Link href="/">
            <h1 className="text-4xl font-semibold">
                Srajit <span className="text-accent">Mishra</span>
            </h1>
            </Link>
        </div>
        <nav className="flex flex-col justify-center items-center gap-8">
            {
                Links.map((link,index)=>{
                 return(
                 <Link href={link.path} key={index} className="text-xl capitalize hover:text-accent transition-all">
                    {link.name}
                 </Link>
                 );
                })}
            
        </nav>
      </SheetContent>
    </Sheet>
  )
}

export default Mobilenav
