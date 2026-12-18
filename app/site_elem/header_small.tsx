"use client"

import Link from "next/link"
import Image from "next/image"

import { use, useState } from "react"



const HeaderSmall = () => {

    const [hideMenu, setHideMenu] = useState(false)

    function displayMore() {
        setHideMenu( !hideMenu )
        console.log(hideMenu)
    }

    const showMenu = {
        display: hideMenu ? "flex" : "none",
    }

    return (

        <div className="xl:hidden w-full flex flex-col">
            <nav className="bg-bg h-24 flex  w-full justify-between items-center border-b-2 border-bgDark">
                <Link href="/" >
                    <div className=" h-full flex flex-row items-center gap-4">
                        <Image 
                        width={80}
                        height={80} 
                        src="/Logo.png" 
                        alt="logo for Ordblindeforeningen Danmark"
                        />
                        <div className="hidden flex-col sm:flex logo-size">
                        <h1><span style={{fontWeight: "extrabold"}}>Ordblinde</span>foreningen</h1>
                        <h1>Danmark</h1>
                        
                        </div>
                    </div>
                </Link>

                <div className="w-16 small-header-icon p-1 pt-2 pl-3 pr-3 flex flex-col" onClick={displayMore}>
                    <div className="h-9 w-full flex flex-col justify-between">
                        <div className="w-full border-t-2 border-primary"></div>
                        <div className="w-full border-t-2 border-primary"></div>
                        <div className="w-full border-t-2 border-primary"></div>
                    </div>
                    <p>Menu</p>
                </div>
            </nav>

            <div style={showMenu} className="bg-bg  min-h-24 px-4 flex overflow-auto h-100 border-r-2 border-b-2 border-primary   w-full ">
                <ul className="grid grid-cols-1 md:grid-cols-2 w-full gap-2">

                    <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size">Om foreningen</Link>
                        <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">FAQ - Ofte stillede spørgsmål</Link>
                            </li>
                            
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Mission Statement</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Politisk Arbejde</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Afdelinger og Kredse</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Samarbejdspartnere</Link>
                            </li>
                        </ul>
                    </li>

                    <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size">Vejledning og resourcer</Link>
                        <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Resourcer til Ordblinde</Link>
                            </li>
                            
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Test af ordblindhed</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Hjælpemidler</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Skolehjælp</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">For fagpersoner</Link>
                            </li>

                             <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Informationsvideoer</Link>
                            </li>
                        </ul>                    
                    </li>

                    <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size">Vejledning og resourcer</Link>
                        <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Resourcer til Ordblinde</Link>
                            </li>
                            
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Test af ordblindhed</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Hjælpemidler</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Skolehjælp</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">For fagpersoner</Link>
                            </li>

                             <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Informationsvideoer</Link>
                            </li>
                        </ul>                    
                    </li>

                     <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size">Nyheder</Link>
                        <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Nyhedsbrev</Link>
                            </li>
                            
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Begivenheder</Link>
                            </li>
                        </ul>                    
                    </li>

                    <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size">Medlem og frivillig</Link>
                        <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Bliv Medlem</Link>
                            </li>
                            
                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Bliv frivillig</Link>
                            </li>

                            <li className="border-t-2 border-primary p-1 w-2/3">
                                <Link href="/">Støt os</Link>
                            </li>
                        </ul>                    
                    </li>

                    <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size  border-primary">Kontakt</Link>
                         <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                            </li>
                            
                        </ul>    
                    </li>

                    <li className=" mb-2 border-primary w-full">
                        <Link href="/" className="logo-size">Shop</Link>
                          <ul className="ml-4 flex mt-1 flex-col gap-1">
                            <li className="border-t-2 border-primary p-1 w-2/3">
                            </li>
                            
                        </ul>    
                    </li>
                </ul>
            </div>

        </div>
    )
}

export default HeaderSmall;