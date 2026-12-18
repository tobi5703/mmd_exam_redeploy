import Link from "next/link";
import Image from "next/image";

import HeaderSmall from "./header_small";

//CSS for arrow from here: https://stackoverflow.com/questions/23706460/how-to-show-an-arrow-down-symbol-with-css

const Header = () => {
    return(
        <header className="m-4 sticky top-4 shadow-md border-t-2 border-primaryDark">
          {/* Render on 1250 px and above */}
          <nav className=" bg-bg h-24 px-4 hidden  xl:flex justify-between">
            <Link href="/" >
              <div className=" h-full flex flex-row items-center gap-4">
                  <Image 
                  width={80}
                  height={80} 
                  src="/Logo.png" 
                  alt="logo for Ordblindeforeningen Danmark"
                  />
                  <div className="flex flex-col logo-size">
                    <h1><span style={{fontWeight: "bold"}}>Ordblinde</span>foreningen</h1>
                    <h1>Danmark</h1>
                    
                  </div>
              </div>
            </Link>

            
            <div className=" h-full flex">

              <ul className="flex flex-row items-center nav-bar-ul">
                <li className="nav-bar-li has-dropdown">
                  <Link className="flex flex-row items-center gap-1" href="/about">Om foreningen <div className="nav-bar-arrow-down"></div></Link>
                   <ul className="dropdown bg-bgDark gap-y-10">
                    <li className="p-2 dropdown-item">FAQ - Ofte Stillede spørgsmål</li>
                    <li className="p-2 dropdown-item">Mission Statement</li>
                    <li className="p-2 dropdown-item">Politisk Arbejde</li>
                    <li className="p-2 dropdown-item">Afdelinger og kredse</li>
                    <li className="p-2 dropdown-item">Samarbejdspartnere</li>
                  </ul>
                </li>
                
                <li className="nav-bar-li has-dropdown">
              
                  <Link className="flex flex-row items-center gap-1" href="/">Vejledning og resourcer <div className="nav-bar-arrow-down"></div></Link>

                   <ul className="dropdown bg-bgDark gap-y-10">
                    <li className="p-2 dropdown-item">Resourcer til ordblinde</li>
                    <li className="p-2 dropdown-item">Test af ordblindhed</li>
                    <li className="p-2 dropdown-item">Hjælpemidler</li>
                    <li className="p-2 dropdown-item">Skolehjælp</li>
                    <li className="p-2 dropdown-item">For fagpersoner</li>
                    <li className="p-2 dropdown-item">Informationsvideoer</li>
                  </ul>
                </li>

                <li className="nav-bar-li has-dropdown">
                  <Link className="flex flex-row items-center gap-1" href="/events">Nyheder <div className="nav-bar-arrow-down"></div></Link>
                   <ul className="dropdown bg-bgDark gap-y-10">
                    <li className="p-2 dropdown-item">Nyhedsbrev</li>
                    <li className="p-2 dropdown-item">Begivenheder</li>
                  </ul>
                </li>

                <li className="nav-bar-li has-dropdown">
                  <Link className="flex flex-row items-center gap-1" href="/membership">Medlem og frivillig <div className="nav-bar-arrow-down"></div></Link>

                   <ul className="dropdown bg-bgDark gap-y-10">
                    <li className="p-2 dropdown-item">Bliv Medlem</li>
                    <li className="p-2 dropdown-item">Bliv frivillig</li>
                    <li className="p-2 dropdown-item">Støt os</li>
                  </ul>
                </li>

                 <li className="nav-bar-li">
                  <Link href="/">Kontakt</Link>
                </li>

                <li className="nav-bar-li">
                  <Link href="/">Shop</Link>
                </li>

              </ul>
            </div> 
          </nav>
          
          <HeaderSmall />

        </header>
    )
}

export default Header;