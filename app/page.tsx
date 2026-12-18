import Link from "next/link";
import EventCard from "./components/event_card";
import Foldout from "./components/foldout";
import ScrollSection from "./components/scroll_section";

const Home = () => {


    return(
        <div className="w-full  flex flex-col gap-20  items-center">

            <ScrollSection header="Begivenheder">
                    <EventCard module="1" />
                    <EventCard module="2"/>
                    <EventCard module="3"/>
                    <EventCard module="4"/>
                    <EventCard module="5"/>
                    <EventCard module="6"/>
                    <EventCard module="7"/>
            </ScrollSection>

         



            <section className="support-us content-container flex flex-col lg:flex-row justify-between gap-4" >
                <div className="lg:w-56/100 w-full hidden lg:block   bg-black">

                </div>
                
                <div className="lg:w-42/100 w-full bg-bg p-5 flex flex-col gap-4">  
                    <h2 className="header-two">
                        Støt os
                    </h2>
                    <p className="xl:w-95 w-full">
                        Når du støtter Ordblindeforeningen, støtter du mennesker med ordblindhed. Vi kæmper for bedre vilkår for de næsten 500.000 danskere med ordblindhed, og når du støtter foreningen, går pengene direkte til at forbedre hverdagen for dem og deres familier. Sammen skaber vi forandring!
                    </p>
                    <p className="xl:w-95 w-full">
                        Alle bidrag hjælper, og du bestemmer selv, hvor meget du vil give.
                    </p>
                    <p>
                        Foreningens arbejde bæres hovedsageligt af frivillige kræfter i hovedbestyrelsen og i de lokale kredse rundt om i Danmark. Det betyder, at din støtte gør en stor forskel, og at pengene kommer sagen direkte til gavn.
                    </p>
                    <div className="flex flex-row mt-4 gap-4">
                        <div>
                            <Link href="/" className="button-two">Doner</Link>
                        </div>
                        <div>
                            <Link href="/" className="button-one">Bliv Medlem</Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="protektor content-container flex flex-col gap-4 bg-bg items-center">
                <h2 className="header-hero">H.K.H Princesse Marie</h2>
                <div className="flex flex-col xl:flex-row lg:justify-between gap-4 w-8/10 items-center">
                    <div className="bg-black w-90 h-140">

                    </div>


                    <div className=" flex flex-col gap-4 w-full md:w-100 p-4">
                        <h3 className="header-two">Protektor af ordblindeforeningen Danmark</h3>
                        <p>
                            Den 30. maj 2024 meddelte Kongehuset en række ændringer i de kongelige protektioner, hvorved vores protektion overgik fra H.M. Kong Frederik til H.K.H. Prinsesse Marie – vi er beæret over at have Prinsessen som vores nye kongelige protektor.
                        </p>
                        <p>
                            Prinsessen har et særligt fokus på personer, der lever med et skjult handicap, hvilket afspejles i Prinsessens protektioner, der, foruden Ordblindeforeningen Danmark, blandt andet tæller Autismeforeningen og Epilepsiforeningen. Vi er stolte over at være en del af dette ensemble.
                        </p>
                        <p>
                            Stor tak til Kongehuset og H.K.H. Prinsesse Marie for at sætte fokus på ordblindesagen. Sammen skaber vi bedre vilkår for mennesker med ordblindhed.
                        </p>
                        <p>
                            Foto: Steen Brogaard
                        </p>
                        <div className="flex sm:hidden">
                            <Link href="/" className="button-two">Læs mere</Link>
                        </div>
                         <div className="hidden sm:flex">
                            <Link href="/" className="button-two">Læs mere om protektioerne</Link>
                        </div>
                        </div>
                    
                </div>
            </section>

            <div className="w-full bg-bg flex flex-col items-center">
                <section className="foreningen content-container flex flex-col gap-12 items-center border-primary">
                    <div className="flex lg:flex-row items-center flex-col gap-12">
                        <div className="md:w-56/100 w-8/10 h-40 bg-black">

                        </div>

                        <div className="flex flex-col gap-4 lg:w-42/100 w-8/10">
                            <h2 className="header-one">Ordblinde&shy;foreningen</h2>
                            <h3 className="header-two">Mission statement</h3>
                            <p>
                                Ordblindeforeningen er en medlemsforening, som arbejder aktivt for at hjælpe de næsten 500.000 ordblinde og deres pårørende.
                            </p>
                            <p>
                                Foreningen skal arbejde for en generel anerkendelse af ordblindhed og udbrede kendskabet til vilkår og muligheder for mennesker med ordblindhed.
                            </p>
                        </div>
                    </div>

                    <div className="flex lg:flex-row flex-col-reverse items-center gap-12">
                        <div className="flex flex-col gap-4 lg:w-42/100 w-8/10">
                            
                            <h3 className="header-two">Politisk Arbejde</h3>
                            <p>
                                Politisk arbejde begynder ikke på Christiansborg. Det begynder hos de mennesker, som beslutningerne får betydning for. Hos forældrene, der er bekymrede for deres barns skolegang, hos eleven, der ikke må bruge sine hjælpemidler, og hos den studerende, der bruger så mange kræfter på uddannelsen, at der ikke er overskud til et studiejob.
                            </p>
                            <p>
                                Ordblindeforeningen arbejder for, at mennesker med ordblindhed får en reel mulighed for at lære, uddanne sig og deltage aktivt i samfundet. Hele livet.
                            </p>
                        </div>

                        <div className="md:w-56/100 w-8/10 h-40 bg-black">

                        </div>
                    </div>

                    <div>
                        <Link href="/about" className="button-one">Læs mere</Link>
                    </div>                
                </section>
            </div>

            <ScrollSection header="Nyheder"> 
                <EventCard module="1"/>
                <EventCard module="2"/>
                <EventCard module="3"/>
                <EventCard module="4"/>
               </ScrollSection>

            <section className="FAQ-main flex flex-col items-center content-container bg-bg gap-4">
                <h2 className="header-hero">
                    FAQ
                </h2>
                

                <Foldout />
                <Foldout />
                <Foldout />

                <div>
                    <Link href="/" className="button-two">Se alle spørgsmål</Link>
                </div>
            </section>
          

        </div>
    )
}

export default Home;