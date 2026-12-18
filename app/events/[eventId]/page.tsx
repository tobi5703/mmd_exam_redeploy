//Deconstruction from https://www.youtube.com/watch?v=6jQdZcYY8OY&t=3013s
import Link from "next/link";

export default async function EventSingle({params}: 
    //deconstruct the params
    {params: Promise<{eventId: string}>
}) {

    //grab the id as a const to be able to use it on the website
    const { eventId } = await params;

    return (
        
        <div className="content-container bg-bg flex flex-col gap-4 m-auto">
            <h1 className="header-one">Lær at bruge AI i dit arbejdsliv - Modul {eventId}: Hvad er AI? (online) </h1>
            <div className="flex flex-row justify-between gap-4">
                <div className="w-161 min-h-40 flex flex-col gap-4">
                    <div className="w-full h-90 border-2 border-primary">

                    </div>
                    <h2 className="header-two">Modul 1: Hvad er AI?</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed consectetur metus. Aliquam commodo mi ut arcu hendrerit finibus. Ut non quam risus. Aliquam ut magna egestas, egestas justo et, congue nisl.
                    </p>
                    <p>
                        Proin leo tellus, consectetur sit amet lorem eu, tristique vehicula arcu. Fusce at nulla eros. Sed non lacus urna. Ut lobortis hendrerit ligula, nec scelerisque justo porta auctor. Etiam sit amet lacinia urna. Quisque sagittis sapien sit amet tempor vehicula. Nulla eget nisl molestie, porttitor eros id, dictum velit. 
                    </p>
                    <h3 className="header-two">Om forløbet</h3>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed consectetur metus. Aliquam commodo mi ut arcu hendrerit finibus. Ut non quam risus. Aliquam ut magna egestas, egestas justo et, congue nisl.
                    </p>
                    <p>
                        Proin leo tellus, consectetur sit amet lorem eu, tristique vehicula arcu. Fusce at nulla eros. Sed non lacus urna. Ut lobortis hendrerit ligula, nec scelerisque justo porta auctor. Etiam sit amet lacinia urna. Quisque sagittis sapien sit amet tempor vehicula. Nulla eget nisl molestie, porttitor eros id, dictum velit. 
                    </p>
                </div>
                <div className="w-100 min-h-40 flex flex-col gap-4">
                    <div className="w-full border-2 border-primary bg-bgDark flex flex-col p-4 gap-5">
                        <h2 className="header-three">
                            Billeter
                        </h2>
                        <div className="flex flex-row justify-between w-full align-center">
                            <p>Modul 1</p>
                            <div className="flex flex-row align-center gap-2">
                                <p>Kr: 0,00 </p> 
                                <div className="w-8 h-8 border-1 border-primary">

                                </div>
                                <div className="w-8 h-8 border-1 border-primary">

                                </div>
                                <div className="w-8 h-8 border-1 border-primary">

                                </div>
                            </div>
                            
                        </div>
                        <div className="mb-4">
                                <Link href="/" className="button-two">Køb biletter</Link>
                        </div>
                    </div>

                    <div className="w-full border-2 border-primary bg-bgDark flex flex-col p-4 gap-5">
                        <h2 className="header-three">
                            Detaljer
                        </h2>
                        <div>
                            <p className="header-three">Dato</p>
                            <p>20 Januar 2027</p>
                        </div>
                         <div>
                            <p className="header-three">Tidspunkt</p>
                            <p>20 Januar 2027</p>
                        </div>
                         <div>
                            <p className="header-three">Sted</p>
                            <p>20 Januar 2027</p>
                        </div>
                         <div>
                            <p className="header-three">Pris</p>
                            <p>20 Januar 2027</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

