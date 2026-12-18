"use client"

import Link from "next/link";
import { useRef } from "react";

const ScrollSection = ({children, header = "Placeholder titel"}:{children:any, header:string}) => {

    const scrollableSection = useRef<null | HTMLDivElement>(null);

    function goPrevCard() {
        scrollableSection.current?.scrollBy(-400, 0)

    }

    function goNextCard() {
        scrollableSection.current?.scrollBy(400, 0)

    }

    return(
        <>
         <section className="event-carousel content-container bg-bg gap-12 flex flex-col">
                <div className="flex flex-col lg:flex-row justify-between w-full">
                    <h2 className="header-one">{header}</h2>
                    <div className="w-40 flex flex-row justify-between">
                        <p className="button-one cursor-pointer" onClick={goPrevCard}>{"<"}</p>
                        <p className="button-one cursor-pointer" onClick={goNextCard}>{">"}</p>
                    </div>
                </div>
 
                <div ref={scrollableSection} className="flex flex-row  scrollable gap-5">
                    {children}
                </div>
                <div>
                    <Link href="/" className="button-one">Se alle events</Link>
                </div>
            </section>
        </>
    )
}

export default ScrollSection;